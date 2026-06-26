export async function checkEmailExists(email) {
  try {
    const response = await fetch(
      `http://localhost:3001/users?email=${encodeURIComponent(email)}`
    );

    const users = await response.json();

    return users.length > 0;
  } catch (error) {
    console.error(error);
    throw error;
  }
}