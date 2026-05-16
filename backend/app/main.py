from fastapi import (
    FastAPI,
    WebSocket
)

from fastapi.middleware.cors import CORSMiddleware

from app.routes import (
    auth_routes,
    threat_routes
)

app = FastAPI(
    title="AI Threat Intelligence Platform"
)

# CORS FIX
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ROUTES
app.include_router(auth_routes.router)
app.include_router(threat_routes.router)

clients = []

@app.websocket("/ws")
async def websocket_endpoint(
    websocket: WebSocket
):

    await websocket.accept()

    clients.append(websocket)

    while True:

        data = await websocket.receive_text()

        for client in clients:

            await client.send_text(
                f"Threat Alert: {data}"
            )

@app.get("/")
def home():

    return {
        "message": "Platform Running"
    }