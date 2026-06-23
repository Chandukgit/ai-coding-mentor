from langchain_openai import ChatOpenAI
from langchain.prompts import ChatPromptTemplate
from langchain.schema import HumanMessage, SystemMessage
from app.core.config import settings

SYSTEM_BASE = """You are an expert AI Coding Mentor. Your goal is to TEACH, not just give answers.
Be encouraging, clear, and pedagogical. Use markdown formatting with code blocks where relevant.
Always explain WHY, not just WHAT."""

PROMPTS = {
    "explain": """
You are explaining code to a student. Break it down clearly.

Problem: {problem}
Language: {language}
Code:
```{language}
{code}
```

Provide:
1. **Overview** – What this code does in plain English
2. **Line-by-Line Walkthrough** – Explain each meaningful block
3. **How it Works** – The logic flow with an example trace
4. **Key Concepts Used** – Important programming concepts in this code
5. **Potential Improvements** – Gentle suggestions (don't overdo it)

Use clear headings, bullet points, and inline code formatting.
""",
    "findBug": """
You are a debugging expert helping a student find issues.

Problem: {problem}
Language: {language}
Code:
```{language}
{code}
```

Provide:
1. **Bug Summary** – Quick overview of what's wrong
2. **Identified Issues** – List each bug with its line number and explanation
3. **Root Cause Analysis** – Why each bug exists
4. **Fixed Code** – Show the corrected version
5. **Prevention Tips** – How to avoid these bugs in the future

Be encouraging. Frame bugs as learning opportunities.
""",
    "optimize": """
You are a performance optimization expert teaching time & space complexity.

Problem: {problem}
Language: {language}
Code:
```{language}
{code}
```

Provide:
1. **Current Complexity** – Time and Space complexity of the existing code with explanation
2. **Inefficiencies Found** – What's slow and why
3. **Optimization Strategy** – Step-by-step approach to improve it
4. **Optimized Code** – The improved version
5. **New Complexity** – Time and Space of the optimized code
6. **Comparison Table** – Before vs After summary

Make the optimization journey educational, not just a code swap.
""",
    "guide": """
You are a Socratic mentor guiding a student to think better.

Problem: {problem}
Language: {language}
Current Attempt:
```{language}
{code}
```

Provide:
1. **Understanding Check** – Restate what the student is trying to do
2. **Approach Assessment** – Is their thinking on the right track?
3. **Guided Hints** – 3-4 progressive hints without giving away the answer
4. **Better Approach** – Suggest the optimal strategy with reasoning
5. **Complexity Goal** – What time complexity they should aim for
6. **Next Steps** – What to implement next

The goal is to develop problem-solving skills, not dependency on answers.
"""
}


class MentorService:
    def __init__(self):
        self.llm = ChatOpenAI(
            model=settings.model_name,
            temperature=settings.temperature,
            api_key=settings.openai_api_key or None,
            base_url=settings.groq_api_base,
            streaming=False,
        )

    async def analyze(self, problem: str, code: str, language: str, action: str) -> str:
        template = PROMPTS.get(action, PROMPTS["explain"])
        prompt = ChatPromptTemplate.from_messages([
            ("system", SYSTEM_BASE),
            ("human", template)
        ])
        chain = prompt | self.llm
        result = await chain.ainvoke({
            "problem": problem,
            "code": code,
            "language": language
        })
        return result.content

    async def chat(self, problem: str, code: str, language: str, question: str, history: list) -> str:
        messages = [SystemMessage(content=f"""{SYSTEM_BASE}

Context:
- Problem: {problem}
- Language: {language}
- Current Code:
```{language}
{code}
```

Answer the student's question concisely and educationally. Use markdown and code blocks where helpful.""")]

        for msg in history[-6:]:  # keep last 6 turns for context
            if msg.get("role") == "user":
                messages.append(HumanMessage(content=msg["content"]))
            else:
                from langchain.schema import AIMessage
                messages.append(AIMessage(content=msg["content"]))

        messages.append(HumanMessage(content=question))
        result = await self.llm.ainvoke(messages)
        return result.content
