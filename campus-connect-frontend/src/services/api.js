const BASE_URL = "http://localhost:5000/api";

export const registerUser = async (data) => {
  return fetch(`${BASE_URL}/users/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  }).then(res => res.json());
};

export const loginUser = async (data) => {
  return fetch(`${BASE_URL}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  }).then(res => res.json());
};

export const getFeed = async (userId) => {
  return fetch(`${BASE_URL}/posts/feed/${userId}`)
    .then(res => res.json());
};