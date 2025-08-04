import chalk from "chalk";

const promptQRCode = [
  {
    name: "link",
    description: chalk.yellow("Digite o link para gerar o QR Code"),
  },
  {
    name: "type",
    description: chalk.yellow(
      "Escolha o tipo de QR Code (1 - NORMAL, 2 - TERMINAL)"
    ),

    pattern: /^[1-2]+$/,
    message: chalk.red.italic("Digite 1 para NORMAL ou 2 para TERMINAL"),
    required: true,
  },
];

export default promptQRCode;
