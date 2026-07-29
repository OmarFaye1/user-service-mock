/* eslint-disable no-unused-vars */
const Service = require('./Service');

// Utilisateur de base réutilisé pour simuler une "base de données" en mémoire
const buildMockUser = (overrides = {}) => ({
  id: overrides.id || '123e4567-e89b-12d3-a456-426614174000',
  keycloakId: 'keycloak-abc-123',
  email: 'user@example.com',
  firstName: 'Jean',
  lastName: 'Dupont',
  phone: '+33123456789',
  photoUrl: 'https://example.com/photos/jean.jpg',
  biography: "Ancien élève passionné par l'informatique.",
  birthDate: '1980-05-15',
  gender: 'MALE',
  type: 'ALUMNI',
  status: 'ACTIVE',
  address: {
    country: 'France',
    city: 'Paris',
    street: '10 rue de la Paix',
    postalCode: '75002',
  },
  createdAt: '2023-01-01T12:00:00Z',
  updatedAt: '2023-06-01T15:30:00Z',
  ...overrides,
});

/**
* Créer un profil utilisateur
* Création d'un profil métier après création de l'utilisateur dans Keycloak.
*
* createUserRequest CreateUserRequest
* returns User
* */
const createUser = ({ createUserRequest }) => new Promise(
  async (resolve, reject) => {
    try {
      const newUser = buildMockUser({
        id: '223e4567-e89b-12d3-a456-426614174099',
        keycloakId: createUserRequest.keycloakId,
        email: createUserRequest.email,
        firstName: createUserRequest.firstName,
        lastName: createUserRequest.lastName,
        phone: createUserRequest.phone,
        type: createUserRequest.type || 'STUDENT',
        address: createUserRequest.address,
        status: 'ACTIVE',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      resolve(Service.successResponse(newUser, 201));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);

/**
* Supprimer un utilisateur
*
* userId UUID
* no response value expected for this operation
* */
const deleteUser = ({ userId }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse(null, 204));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);

/**
* Récupérer le profil de l'utilisateur connecté
*
* returns User
* */
const getCurrentUser = () => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse(buildMockUser()));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);

/**
* Obtenir un utilisateur par ID
*
* userId UUID
* returns User
* */
const getUserById = ({ userId }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse(buildMockUser({ id: userId })));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);

/**
* Rechercher les utilisateurs
*
* name String  (optional)
* email String  (optional)
* type UserType  (optional)
* page Integer  (optional)
* size Integer  (optional)
* returns UserPage
* */
const searchUsers = ({ name, email, type, page, size }) => new Promise(
  async (resolve, reject) => {
    try {
      const content = [
        buildMockUser({
          id: '123e4567-e89b-12d3-a456-426614174000',
          firstName: 'Alice',
          lastName: 'Martin',
          email: 'user1@example.com',
          type: 'TEACHER',
        }),
        buildMockUser({
          id: '223e4567-e89b-12d3-a456-426614174001',
          firstName: 'Bob',
          lastName: 'Durand',
          email: 'user2@example.com',
          type: 'STUDENT',
        }),
      ];
      resolve(Service.successResponse({
        content,
        page: page || 0,
        size: size || 20,
        totalElements: content.length,
        totalPages: 1,
        hasNext: false,
        hasPrevious: false,
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);

/**
* Modifier son propre profil
*
* updateUserRequest UpdateUserRequest
* returns User
* */
const updateCurrentUser = ({ updateUserRequest }) => new Promise(
  async (resolve, reject) => {
    try {
      const updated = buildMockUser({
        ...updateUserRequest,
        updatedAt: new Date().toISOString(),
      });
      resolve(Service.successResponse(updated));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);

/**
* Modifier un utilisateur
*
* userId UUID
* updateUserRequest UpdateUserRequest
* returns User
* */
const updateUser = ({ userId, updateUserRequest }) => new Promise(
  async (resolve, reject) => {
    try {
      const updated = buildMockUser({
        id: userId,
        ...updateUserRequest,
        updatedAt: new Date().toISOString(),
      });
      resolve(Service.successResponse(updated));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);

module.exports = {
  createUser,
  deleteUser,
  getCurrentUser,
  getUserById,
  searchUsers,
  updateCurrentUser,
  updateUser,
};