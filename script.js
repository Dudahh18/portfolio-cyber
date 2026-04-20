const cursorGlow = document.getElementById("cursorGlow");

window.addEventListener("mousemove", (e) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

const translations = {
  pt: {
    "nav.about": "Sobre",
    "nav.experience": "Experiência",
    "nav.projects": "Projetos",
    "nav.metrics": "Métricas",
    "nav.certs": "Certificados",
    "nav.contact": "Contato",
    "hero.kicker": "PORTFÓLIO • CYBER GIRL • INTERATIVO",
    "hero.subtitle": "Estudante de Ciência da Computação focada em <strong>defesa cibernética</strong>, infraestrutura de TI e práticas ofensivas/defensivas.",
    "hero.cta": "Entrar em contato",
    "about.title": "Sobre",
    "about.text": "Sou estudante de Ciência da Computação com foco em Segurança da Informação e Infraestrutura de TI. Tenho experiência com redes, gerenciamento de acessos, VPNs e controle de permissões. Estou me especializando em cibersegurança ofensiva e defensiva, com interesse em GRC, LGPD e defesa de perímetro.",
    "experience.title": "Experiência Profissional",
    "experience.item1": "Estagiária de Infraestrutura • Atlantic Nickel",
    "experience.item2": "Estagiária de Infraestrutura • Friopeças",
    "skills.title": "Atuação Técnica",
    "skills.s1": "Suporte técnico a usuários finais (hardware, software e sistemas corporativos)",
    "skills.s2": "Gerenciamento de chamados via Service Desk",
    "skills.s3": "Administração básica de Active Directory (usuários, grupos, OUs, permissões)",
    "skills.s4": "Gerenciamento de File Server e permissões por grupos/usuários",
    "skills.s5": "Administração Microsoft 365 (Azure AD / Entra ID)",
    "skills.s6": "Configuração e suporte de VPN corporativa",
    "skills.s7": "Onboarding e offboarding de colaboradores",
    "skills.s8": "Apoio em políticas de Segurança da Informação e monitoramento básico",
    "projects.title": "Projetos",
    "projects.p1t": "Monitoramento de Logs",
    "projects.p1d": "Detecção de comportamento suspeito com análise contínua de eventos.",
    "projects.p2t": "Hardening Windows",
    "projects.p2d": "Reforço de segurança com políticas, permissões e baseline de configuração.",
    "projects.p3t": "Mapeamento de Riscos",
    "projects.p3d": "Identificação de ameaças e priorização de mitigação em ambiente corporativo.",
    "metrics.title": "Cyber Metrics",
    "metrics.softTitle": "Soft Skills",
    "metrics.soft1": "Adaptabilidade/Resiliência",
    "metrics.soft2": "Organização",
    "metrics.soft3": "Comunicação",
    "metrics.soft4": "Trabalho em Equipe",
    "metrics.soft5": "Resolução de Problemas",
    "metrics.hardTitle": "Hard Skills",
    "metrics.hard1": "Python",
    "metrics.hard2": "Análise de Vulnerabilidades",
    "metrics.hard3": "LGPD",
    "metrics.hard4": "Administração de Sistemas",
    "metrics.hard5": "APIs",
    "education.title": "Formação",
    "education.e1": "<strong>Bacharelado em Ciência da Computação</strong> — Dom Helder Escola Superior (fev/2024 – dez/2027, em andamento)",
    "education.e2": "<strong>Ensino Médio</strong> — Colégio Santa Maria Minas (jan/2021 – dez/2023)",
    "languages.title": "Idiomas",
    "languages.l1": "Inglês — básico (em progresso, com foco em leitura técnica)",
    "languages.l2": "Espanhol — intermediário",
    "certs.title": "Certificados",
    "contact.title": "Contato",
    "contact.subtitle": "Para oportunidades na área de cibersegurança e infraestrutura, entre em contato por:",
    "form.nameLabel": "Nome",
    "form.emailLabel": "Seu e-mail",
    "form.subjectLabel": "Assunto",
    "form.messageLabel": "Mensagem",
    "form.sendBtn": "Enviar e-mail"
  },
  en: {
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.metrics": "Metrics",
    "nav.certs": "Certificates",
    "nav.contact": "Contact",
    "hero.kicker": "PORTFOLIO • CYBER GIRL • INTERACTIVE",
    "hero.subtitle": "Computer Science student focused on <strong>cyber defense</strong>, IT infrastructure, and offensive/defensive security practices.",
    "hero.cta": "Get in touch",
    "about.title": "About",
    "about.text": "I am a Computer Science student focused on Information Security and IT Infrastructure. I have experience with networks, access management, VPNs, and permissions control. I am specializing in offensive and defensive cybersecurity, with interest in GRC, LGPD, and perimeter defense.",
    "experience.title": "Professional Experience",
    "experience.item1": "Infrastructure Intern • Atlantic Nickel",
    "experience.item2": "Infrastructure Intern • Friopeças",
    "skills.title": "Technical Activities",
    "skills.s1": "Technical support for end users (hardware, software, and corporate systems)",
    "skills.s2": "Service Desk ticket management",
    "skills.s3": "Basic Active Directory administration (users, groups, OUs, permissions)",
    "skills.s4": "File Server management and access permissions by groups/users",
    "skills.s5": "Microsoft 365 administration (Azure AD / Entra ID)",
    "skills.s6": "Corporate VPN setup and support",
    "skills.s7": "Employee onboarding and offboarding",
    "skills.s8": "Support for Information Security policies and basic monitoring",
    "projects.title": "Projects",
    "projects.p1t": "Log Monitoring",
    "projects.p1d": "Suspicious behavior detection through continuous event analysis.",
    "projects.p2t": "Windows Hardening",
    "projects.p2d": "Security reinforcement with policies, permissions, and configuration baseline.",
    "projects.p3t": "Risk Mapping",
    "projects.p3d": "Threat identification and mitigation prioritization in corporate environments.",
    "metrics.title": "Cyber Metrics",
    "metrics.softTitle": "Soft Skills",
    "metrics.soft1": "Adaptability/Resilience",
    "metrics.soft2": "Organization",
    "metrics.soft3": "Communication",
    "metrics.soft4": "Teamwork",
    "metrics.soft5": "Problem Solving",
    "metrics.hardTitle": "Hard Skills",
    "metrics.hard1": "Python",
    "metrics.hard2": "Vulnerability Analysis",
    "metrics.hard3": "LGPD",
    "metrics.hard4": "Systems Administration",
    "metrics.hard5": "APIs",
    "education.title": "Education",
    "education.e1": "<strong>Bachelor in Computer Science</strong> — Dom Helder Higher School (Feb/2024 – Dec/2027, ongoing)",
    "education.e2": "<strong>High School</strong> — Colégio Santa Maria Minas (Jan/2021 – Dec/2023)",
    "languages.title": "Languages",
    "languages.l1": "English — basic (in progress, focused on technical reading)",
    "languages.l2": "Spanish — intermediate",
    "certs.title": "Certificates",
    "contact.title": "Contact",
    "contact.subtitle": "For cybersecurity and infrastructure opportunities, contact me via:",
    "form.nameLabel": "Name",
    "form.emailLabel": "Your email",
    "form.subjectLabel": "Subject",
    "form.messageLabel": "Message",
    "form.sendBtn": "Send email"
  },
  es: {
    "nav.about": "Sobre mí",
    "nav.experience": "Experiencia",
    "nav.projects": "Proyectos",
    "nav.metrics": "Métricas",
    "nav.certs": "Certificados",
    "nav.contact": "Contacto",
    "hero.kicker": "PORTAFOLIO • CYBER GIRL • INTERACTIVO",
    "hero.subtitle": "Estudiante de Ciencias de la Computación enfocada en <strong>defensa cibernética</strong>, infraestructura TI y prácticas de seguridad ofensiva/defensiva.",
    "hero.cta": "Entrar en contacto",
    "about.title": "Sobre mí",
    "about.text": "Soy estudiante de Ciencias de la Computación enfocada en Seguridad de la Información e Infraestructura de TI. Tengo experiencia con redes, gestión de accesos, VPN y control de permisos. Me estoy especializando en ciberseguridad ofensiva y defensiva, con interés en GRC, LGPD y defensa perimetral.",
    "experience.title": "Experiencia Profesional",
    "experience.item1": "Pasantía en Infraestructura • Atlantic Nickel",
    "experience.item2": "Pasantía en Infraestructura • Friopeças",
    "skills.title": "Actuación Técnica",
    "skills.s1": "Soporte técnico a usuarios finales (hardware, software y sistemas corporativos)",
    "skills.s2": "Gestión de tickets vía Service Desk",
    "skills.s3": "Administración básica de Active Directory (usuarios, grupos, OUs, permisos)",
    "skills.s4": "Gestión de File Server y permisos por grupos/usuarios",
    "skills.s5": "Administración de Microsoft 365 (Azure AD / Entra ID)",
    "skills.s6": "Configuración y soporte de VPN corporativa",
    "skills.s7": "Onboarding y offboarding de colaboradores",
    "skills.s8": "Apoyo en políticas de Seguridad de la Información y monitoreo básico",
    "projects.title": "Proyectos",
    "projects.p1t": "Monitoreo de Logs",
    "projects.p1d": "Detección de comportamientos sospechosos con análisis continuo de eventos.",
    "projects.p2t": "Hardening de Windows",
    "projects.p2d": "Refuerzo de seguridad con políticas, permisos y línea base de configuración.",
    "projects.p3t": "Mapeo de Riesgos",
    "projects.p3d": "Identificación de amenazas y priorización de mitigación en entornos corporativos.",
    "metrics.title": "Métricas Cyber",
    "metrics.softTitle": "Soft Skills",
    "metrics.soft1": "Adaptabilidad/Resiliencia",
    "metrics.soft2": "Organización",
    "metrics.soft3": "Comunicación",
    "metrics.soft4": "Trabajo en Equipo",
    "metrics.soft5": "Resolución de Problemas",
    "metrics.hardTitle": "Hard Skills",
    "metrics.hard1": "Python",
    "metrics.hard2": "Análisis de Vulnerabilidades",
    "metrics.hard3": "LGPD",
    "metrics.hard4": "Administración de Sistemas",
    "metrics.hard5": "APIs",
    "education.title": "Formación",
    "education.e1": "<strong>Licenciatura en Ciencias de la Computación</strong> — Dom Helder Escola Superior (feb/2024 – dic/2027, en curso)",
    "education.e2": "<strong>Secundaria</strong> — Colégio Santa Maria Minas (ene/2021 – dic/2023)",
    "languages.title": "Idiomas",
    "languages.l1": "Inglés — básico (en progreso, con foco en lectura técnica)",
    "languages.l2": "Español — intermedio",
    "certs.title": "Certificados",
    "contact.title": "Contacto",
    "contact.subtitle": "Para oportunidades en ciberseguridad e infraestructura, contáctame por:",
    "form.nameLabel": "Nombre",
    "form.emailLabel": "Tu correo",
    "form.subjectLabel": "Asunto",
    "form.messageLabel": "Mensaje",
    "form.sendBtn": "Enviar correo"
  }
};

function setLanguage(lang) {
  const dict = translations[lang];
  if (!dict) return;

  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!dict[key]) return;

    // Evita quebrar campos do formulário (inputs/textarea) ao trocar idioma
    if (["LABEL", "A", "BUTTON", "H1", "H2", "H3", "P", "LI", "SMALL", "SPAN"].includes(el.tagName)) {
      if (el.tagName === "LABEL") {
        const input = el.querySelector("input, textarea");
        if (input) {
          const translated = dict[key];
          const firstLine = translated.split("\n")[0];
          const textNode = Array.from(el.childNodes).find((node) => node.nodeType === Node.TEXT_NODE);
          if (textNode) {
            textNode.nodeValue = `${firstLine}\n            `;
          } else {
            el.insertBefore(document.createTextNode(`${firstLine}\n            `), el.firstChild);
          }
        } else {
          el.innerHTML = dict[key];
        }
      } else {
        el.innerHTML = dict[key];
      }
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

const canvas = document.getElementById("matrixRain");
const ctx = canvas?.getContext("2d");

if (canvas && ctx) {
  const symbols = "01アイウエオカキクケコサシスセソABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let fontSize = 16;
  let columns = 0;
  let drops = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Math.floor(canvas.width / fontSize);
    drops = Array(columns).fill(1);
  }

  function drawMatrixRain() {
    ctx.fillStyle = "rgba(247, 244, 251, 0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(161, 112, 189, 0.5)";
    ctx.font = `${fontSize}px monospace`;

    for (let i = 0; i < drops.length; i++) {
      const text = symbols[Math.floor(Math.random() * symbols.length)];
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.98) {
        drops[i] = 0;
      }
      drops[i]++;
    }

    requestAnimationFrame(drawMatrixRain);
  }

  resizeCanvas();
  drawMatrixRain();
  window.addEventListener("resize", resizeCanvas);
}

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nome = document.getElementById("nome")?.value.trim() || "";
    const email = document.getElementById("email")?.value.trim() || "";
    const assunto = document.getElementById("assunto")?.value.trim() || "";
    const mensagem = document.getElementById("mensagem")?.value.trim() || "";

    if (!nome || !email || !assunto || !mensagem) {
      if (formStatus) {
        formStatus.textContent = "Preencha todos os campos antes de enviar.";
        formStatus.className = "form-status error";
      }
      return;
    }

    if (formStatus) {
      formStatus.textContent = "Enviando mensagem...";
      formStatus.className = "form-status";
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ nome, email, assunto, mensagem })
      });

      let data = null;
      try {
        data = await response.json();
      } catch (parseError) {
        data = null;
      }

      if (!response.ok || !data?.ok) {
        throw new Error(data?.error || "Não foi possível enviar sua mensagem agora. Tente novamente em instantes.");
      }

      if (formStatus) {
        formStatus.textContent = "Mensagem enviada com sucesso!";
        formStatus.className = "form-status success";
      }

      contactForm.reset();
    } catch (error) {
      if (formStatus) {
        formStatus.textContent = error?.message || "Não foi possível enviar sua mensagem agora. Tente novamente em instantes.";
        formStatus.className = "form-status error";
      }
    }
  });
}

setLanguage("pt");
