const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

const allowedOrigin = process.env.ALLOWED_ORIGIN;

app.use(
  cors({
    origin: allowedOrigin ? allowedOrigin : true
  })
);
app.use(express.json());
app.use(express.static(__dirname));

app.get("/health", (req, res) => {
  res.json({ ok: true, message: "Server running" });
});

app.post("/api/contact", async (req, res) => {
  try {
    const { nome, email, assunto, mensagem } = req.body || {};

    if (!nome || !email || !assunto || !mensagem) {
      return res.status(400).json({
        ok: false,
        error: "Todos os campos são obrigatórios."
      });
    }

    const requiredEnvVars = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS"];
    const missingEnvVars = requiredEnvVars.filter((key) => !process.env[key]);

    if (missingEnvVars.length > 0) {
      console.error("Configuração SMTP ausente:", missingEnvVars);
      return res.status(500).json({
        ok: false,
        error: "Serviço de e-mail indisponível no momento. Tente novamente mais tarde."
      });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: String(process.env.SMTP_SECURE || "false") === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    await transporter.verify();

    const toEmail = process.env.CONTACT_TO || "mealvesdeoliveira25@gmail.com";

    await transporter.sendMail({
      from: `"Portfolio Contato" <${process.env.SMTP_USER}>`,
      to: toEmail,
      replyTo: email,
      subject: `[Portfolio] ${assunto}`,
      text: `Nome: ${nome}\nE-mail: ${email}\n\nMensagem:\n${mensagem}`,
      html: `
        <h2>Novo contato do portfólio</h2>
        <p><strong>Nome:</strong> ${nome}</p>
        <p><strong>E-mail:</strong> ${email}</p>
        <p><strong>Assunto:</strong> ${assunto}</p>
        <p><strong>Mensagem:</strong><br/>${mensagem.replace(/\n/g, "<br/>")}</p>
      `
    });

    return res.json({ ok: true, message: "E-mail enviado com sucesso." });
  } catch (error) {
    console.error("Erro ao enviar e-mail:", {
      message: error?.message,
      code: error?.code,
      response: error?.response,
      command: error?.command
    });

    return res.status(500).json({
      ok: false,
      error: "Não foi possível enviar sua mensagem agora. Tente novamente em instantes."
    });
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
