import os

import requests

from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("VT_API_KEY")

def scan_hash(file_hash):

    url = f"https://www.virustotal.com/api/v3/files/{file_hash}"

    headers = {
        "x-apikey": API_KEY
    }

    response = requests.get(
        url,
        headers=headers
    )

    return response.json()