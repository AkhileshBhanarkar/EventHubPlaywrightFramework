export const users = {
  validUserLoginCreds: { username: 'akhilesh@gmail.com', password: 'Akhil84465@' },
  invalidUserCreds: { username: 'wrong@example.com', password: 'wrong_pass' },
  validUserRegistrationCreds: { username: `test${Date.now()}@example.com`, password: 'Password123!', confirmPassword: 'Password123!' },
  invalidEmailRegistrationCreds: { username: `invalid${Date.now()}@example.com`, password: 'Password123!', confirmPassword: 'Password123!' },
  invalidPasswordRegistrationCreds: { username: `test${Date.now()}@example.com`, password: 'Password123', confirmPassword: 'Password123!' },
  invalidConfirmPasswordRegistrationCreds: { username: `test${Date.now()}@example.com`, password: 'Password123!', confirmPassword: 'Password123' }

};
