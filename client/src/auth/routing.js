export const HOME_BY_ROLE = {
    mill: '/mill',
    agent: '/agent',
    farmer: '/farmer',
};

export function landingPath(user) {
    if (user.mustResetPassword) return '/reset-password';
    if (user.role === 'farmer' && !user.profileComplete) return '/farmer/profile';
    return HOME_BY_ROLE[user.role];

}