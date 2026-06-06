function createRegisterUser() {
  const uniqueId = Date.now();

  return {
    email: `medifinder.test.${uniqueId}@example.com`,
    username: `medifindertest${uniqueId}`,
    password: "Test12345!",
    country: "Türkiye",
    city: "İzmir",
  };
}

module.exports = { createRegisterUser };
