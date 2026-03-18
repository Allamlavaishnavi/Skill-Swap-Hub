from fastapi import FastAPI
from pydantic import BaseModel
from sentence_transformers import SentenceTransformer
from vector_index import add_user, search

app = FastAPI()

model = SentenceTransformer("all-MiniLM-L6-v2")


# ===============================
# Request Models
# ===============================

class SkillUser(BaseModel):
    user_id: str
    teach_skills: str
    learn_skills: str


class SearchUser(BaseModel):
    user_id: str
    learn_skills: str


# ===============================
# Add / Update User Embedding
# ===============================

@app.post("/add-user")
def add_user_embedding(data: SkillUser):

    # Combine both skills
    combined_skills = data.teach_skills + " " + data.learn_skills

    vector = model.encode(combined_skills)

    add_user(data.user_id, vector)

    return {"status": "added"}


# ===============================
# Search Best Matches
# ===============================

@app.post("/search")
def search_users(data: SearchUser):

    vector = model.encode(data.learn_skills)

    results = search(vector)

    # remove same user from results
    filtered = [uid for uid in results if uid != data.user_id]

    return {"matches": filtered}