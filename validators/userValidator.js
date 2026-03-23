exports.validateUser = (user) => {
    const { username, email } = user;
    if (!username || typeof username !== 'string') return 'Valid username is required';
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) return 'Valid email format required';
    return null;
};
