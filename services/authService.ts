
// --- IMPORTANT ---
// This service uses localStorage to simulate a backend for user authentication.
// It is NOT secure and should NEVER be used in a real production application.
// Passwords are stored in a reversible format (base64) which is not encryption.
// In a real app, you would use a proper backend server with a database and strong password hashing (e.g., bcrypt).

const USERS_KEY = 'app_users';
const CURRENT_USER_KEY = 'app_current_user';

// Simulate password hashing. btoa is NOT a secure hashing function.
const pseudoHash = (password: string): string => btoa(password);

export const registerUser = (email: string, password: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const usersStr = localStorage.getItem(USERS_KEY);
        const users = usersStr ? JSON.parse(usersStr) : [];
        
        const existingUser = users.find((user: { email: string }) => user.email === email);
        if (existingUser) {
          return reject(new Error('User with this email already exists.'));
        }
        
        const newUser = {
          email,
          passwordHash: pseudoHash(password),
        };
        
        users.push(newUser);
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
        resolve();
      } catch (error) {
        reject(new Error('Failed to register user.'));
      }
    }, 500); // Simulate network delay
  });
};

export const loginUser = (email: string, password: string): Promise<{ email: string }> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const usersStr = localStorage.getItem(USERS_KEY);
        const users = usersStr ? JSON.parse(usersStr) : [];
        
        const user = users.find((u: { email: string }) => u.email === email);
        
        if (!user) {
          return reject(new Error('Invalid email or password.'));
        }
        
        if (user.passwordHash === pseudoHash(password)) {
          const loggedInUser = { email: user.email };
          localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(loggedInUser));
          resolve(loggedInUser);
        } else {
          reject(new Error('Invalid email or password.'));
        }
      } catch (error) {
        reject(new Error('Failed to log in.'));
      }
    }, 500); // Simulate network delay
  });
};

export const logoutUser = (): Promise<void> => {
    return new Promise((resolve) => {
        localStorage.removeItem(CURRENT_USER_KEY);
        resolve();
    });
};

export const getCurrentUser = (): { email: string } | null => {
    try {
        const userStr = localStorage.getItem(CURRENT_USER_KEY);
        return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
        return null;
    }
};

export const getAllUsers = (): Promise<{ email: string }[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const usersStr = localStorage.getItem(USERS_KEY);
            const users = usersStr ? JSON.parse(usersStr) : [];
            const safeUsers = users.map((u: { email: string }) => ({ email: u.email }));
            resolve(safeUsers);
        }, 300);
    });
};
