export const BASE_URL = 'https://isepgym-24b2.restdb.io/rest';
export const API_KEY = '40f3a2b81ba8c91c64173112fc8405605d967';

const HEADERS = {
    'Content-Type': 'application/json',
    'x-apikey': API_KEY,
    'cache-control': 'no-cache',
};

// --- READ (GET) ---
export const getAulas = async () => {
    console.log('[API] GET /aulas');
    const response = await fetch(`${BASE_URL}/aulas`, {
        method: 'GET',
        headers: HEADERS,
    });
    if (!response.ok) throw new Error('Erro ao carregar aulas');
    return await response.json();
};

export const getDesportos = async () => {
    const response = await fetch(`${BASE_URL}/desportos`, {
        method: 'GET',
        headers: HEADERS,
    });
    if (!response.ok) throw new Error('Erro ao carregar desportos');
    return await response.json();
};

export const getUsers = async () => {
    const response = await fetch(`${BASE_URL}/users`, {
        method: 'GET',
        headers: HEADERS,
    });
    if (!response.ok) throw new Error('Erro ao carregar utilizadores');
    return await response.json();
};

export const getInscricoes = async (query = null) => {
  const url = query
    ? `${BASE_URL}/inscricoes?q=${encodeURIComponent(JSON.stringify(query))}`
    : `${BASE_URL}/inscricoes`;

  const response = await fetch(url, {
    method: 'GET',
    headers: HEADERS,
  });
  if (!response.ok) throw new Error('Erro ao carregar inscrições');
  return await response.json();
};

export const createInscricao = async dados => {
  const response = await fetch(`${BASE_URL}/inscricoes`, {
    method: 'POST',
    headers: HEADERS,
    body: JSON.stringify(dados),
  });
  if (!response.ok) throw new Error('Erro ao efetuar inscrição');
  return await response.json();
};

// --- CREATE (POST) ---
export const createAula = async (dados) => {
    const response = await fetch(`${BASE_URL}/aulas`, {
        method: 'POST',
        headers: HEADERS,
        body: JSON.stringify(dados),
    });
    if (!response.ok) throw new Error('Erro ao criar aula');
    return await response.json();
};
export const createUser = async userData => {
    const response = await fetch(`${BASE_URL}/users`, {
        method: 'POST',
        headers: HEADERS,
        body: JSON.stringify(userData),
    });
    if (!response.ok) throw new Error('Erro ao criar conta');
    return await response.json();
};


// --- UPDATE (PUT) ---
export const updateAula = async (id, dados) => {
    const response = await fetch(`${BASE_URL}/aulas/${id}`, {
        method: 'PUT',
        headers: HEADERS,
        body: JSON.stringify(dados),
    });
    if (!response.ok) throw new Error('Erro ao atualizar aula');
    return await response.json();
};

// --- DELETE (DELETE) ---
export const deleteAula = async id => {
  const response = await fetch(`${BASE_URL}/aulas/${id}`, {
    method: 'DELETE',
    headers: HEADERS,
  });
  if (!response.ok) throw new Error('Erro ao apagar aula');
  return true;
};
// --- UPDATE USER PASSWORD (PUT) ---
export const updateUserPassword = async (id, dados) => {
  const response = await fetch(`${BASE_URL}/users/${id}`, {
    method: 'PUT',
    headers: HEADERS,
    body: JSON.stringify(dados),
  });
  if (!response.ok) throw new Error('Erro ao atualizar password');
  return await response.json();
};
// --- DELETE INSCRIÇÃO (DELETE) ---
export const deleteInscricao = async id => {
  console.log('[API] DELETE /inscricoes/' + id);
  const response = await fetch(`${BASE_URL}/inscricoes/${id}`, {
    method: 'DELETE',
    headers: HEADERS,
  });
  if (!response.ok) throw new Error('Erro ao cancelar inscrição');
  return true;
};
