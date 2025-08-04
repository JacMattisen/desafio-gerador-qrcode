import qr from "qrcode-terminal";
import chalk from "chalk";

async function handle(err, result) {
  if (err) {
    console.log("Erro ao processar o QR Code:", err);
    return;
  }

  const isSmall = result.type == "2";

  qr.generate(result.link, { small: isSmall }, (qrcode) => {
    console.log(chalk.green("QR Code gerado com sucesso!\n"));
    console.log(qrcode);
  });
}

export default handle;
