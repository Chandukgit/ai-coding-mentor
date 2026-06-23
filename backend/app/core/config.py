from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    openai_api_key: str = ""
    groq_api_base: str = "https://api.groq.com/openai/v1"
    model_name: str = "llama-3.3-70b-versatile"
    temperature: float = 0.3

    class Config:
        env_file = ".env"


settings = Settings()
