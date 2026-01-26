import bcrypt from 'bcrypt';

export function checkPassword(hashedPassword: string, password: string): boolean {
    return bcrypt.compareSync(password, hashedPassword);
}

export default checkPassword;
