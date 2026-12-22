const prisma = require("../../lib/prisma");
const bcrypt = require("bcryptjs");

async function signUpController(req, res, next) { //Função para o cadastro do usuário, com hash da senha via bcrypt
  try {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { 
        name,  
        email,
        password: hashedPassword,
      },
    });

    res.status(201).json({ message: "Usuário criado com sucesso!", userId: user.id });//Mensagem de confirmação do sign up
  } catch (error) {
    next(error);
  }
}

module.exports = { signUpController };
