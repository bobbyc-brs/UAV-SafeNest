import requests

def ask_perplexity(question, api_key):
    headers = {"Authorization": f"Bearer {api_key}"}
    payload = {"query": question}
    response = requests.post("https://api.perplexity.ai/v1/query", json=payload, headers=headers)
    return response.json()
