import bcrypt from "bcryptjs";
import readline from "readline";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Password to hash: ", async (pw) => {
  const hash = await bcrypt.hash(pw, 10);
  console.log("\nPut this in .env.local as ADMIN_PASSWORD_HASH:\n");
  console.log(hash);
  rl.close();
});
