/* @ds-bundle: {"format":4,"namespace":"AishaMomandDesignSystem_ae6873","components":[{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"MetaField","sourcePath":"components/core/MetaField.jsx"},{"name":"ProjectCard","sourcePath":"components/core/ProjectCard.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Footer","sourcePath":"components/navigation/Footer.jsx"},{"name":"Link","sourcePath":"components/navigation/Link.jsx"}],"sourceHashes":{"components/brand/Logo.jsx":"e29ae0ad30b7","components/core/Button.jsx":"9ce48c25ea8c","components/core/MetaField.jsx":"01ea9dc314fc","components/core/ProjectCard.jsx":"6b79d1efa3ff","components/core/Tag.jsx":"d6068cde5ba1","components/navigation/Footer.jsx":"2b67a6304b01","components/navigation/Link.jsx":"7f9d140b21b9"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.AishaMomandDesignSystem_ae6873 = window.AishaMomandDesignSystem_ae6873 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Logo.jsx
try { (() => {
function Logo({
  name = "Aisha Momand",
  size = 40
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.png",
    alt: "",
    style: {
      width: size,
      height: size,
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font:"var(--text-display-sm)",
      color: "var(--navy-900)",
      whiteSpace: "nowrap"
    }
  }, name));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function Button({
  children = "Get in touch",
  variant = "primary",
  size = "md",
  disabled = false,
  onClick,
  type = "button"
}) {
  const [hovered, setHovered] = React.useState(false);
  const [active, setActive] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  // Sizes align with the type scale: sm/md = --text-nav-link & --text-label (14px), lg = --text-body-md
  const sizes = {
    sm: {
      padding: "8px 16px",
      fontSize: 14
    },
    md: {
      padding: "12px 24px",
      fontSize: 14
    },
    lg: {
      padding: "16px 32px",
      fontSize: "clamp(16px,15.3px + 0.19vw,18px)"
    }
  };
  const palette = {
    primary: {
      bg: "var(--action-primary)",
      bgHover: "var(--action-primary-hover)",
      bgActive: "var(--action-primary-active)",
      fg: "var(--cream-50)",
      border: "var(--navy-900)",
      shadow: "var(--navy-900)"
    },
    secondary: {
      bg: "var(--butter-100)",
      bgHover: "var(--butter-100)",
      bgActive: "var(--butter-100)",
      fg: "var(--navy-900)",
      border: "var(--navy-900)",
      shadow: "var(--coral-500)"
    },
    ghost: {
      bg: "transparent",
      bgHover: "var(--action-secondary-hover)",
      bgActive: "var(--action-secondary-active)",
      fg: "var(--navy-900)",
      border: "transparent",
      shadow: "transparent"
    }
  }[variant];
  const bg = disabled ? "var(--action-disabled-bg)" : active ? palette.bgActive : hovered ? palette.bgHover : palette.bg;
  const fg = disabled ? "var(--action-disabled-fg)" : palette.fg;
  const isOffset = (variant === "primary" || variant === "secondary") && !disabled;
  const offset = active ? 1 : hovered ? 6 : 4;
  const shadowColor = variant === "primary" ? (hovered ? "var(--coral-600)" : palette.shadow) : (hovered ? "var(--coral-600)" : palette.shadow);
  return /*#__PURE__*/React.createElement("button", {
    type: type,
    disabled: disabled,
    onClick: onClick,
    onPointerEnter: event => event.pointerType !== "touch" && setHovered(true),
    onPointerLeave: () => {
      setHovered(false);
      setActive(false);
    },
    onPointerDown: () => setActive(true),
    onPointerUp: () => setActive(false),
    onPointerCancel: () => setActive(false),
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      ...sizes[size],
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      lineHeight: 1.43,
      background: bg,
      color: fg,
      border: `2px solid ${disabled ? "var(--action-disabled-bg)" : palette.border}`,
      borderRadius: "var(--radius-button,10px)",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.6 : 1,
      transition: active ? "transform var(--duration-press) var(--ease-out), box-shadow var(--duration-press) var(--ease-out)" : "transform var(--duration-fast) var(--ease-out), box-shadow var(--duration-fast) var(--ease-out), background var(--duration-fast) ease, border-color var(--duration-fast) ease",
      boxShadow: isOffset ? `${offset}px ${offset}px 0 ${shadowColor}` : "none",
      transform: matchMedia("(prefers-reduced-motion:reduce)").matches ? "none" : isOffset ? (active ? "translate(3px,3px)" : hovered ? "translate(-2px,-2px)" : "translate(0,0)") : (active && !disabled ? "scale(0.98)" : hovered && !disabled ? "translateY(-1px)" : "none"),
      outline: focused ? "2px solid var(--focus-ring)" : "none",
      outlineOffset: 2,
      minHeight: 44,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 8
    }
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/MetaField.jsx
try { (() => {
function MetaField({
  label = "role",
  value = "UX/UI Designer"
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--text-label)",
      letterSpacing: "var(--track-label)",
      color: "var(--navy-900)",
      textTransform: "uppercase"
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--text-body-md)",
      color: "var(--text-muted)"
    }
  }, value));
}
Object.assign(__ds_scope, { MetaField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/MetaField.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function Tag({
  children = "case study"
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: "var(--radius-badge)",
      background: "var(--surface-badge)",
      padding: "5px 8px",
      display: "inline-flex"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--text-label)",
      letterSpacing: "var(--track-label)",
      color: "var(--text-on-badge)",
      textTransform: "uppercase",
      whiteSpace: "nowrap"
    }
  }, children));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/core/ProjectCard.jsx
try { (() => {
function ProjectCard({
  title = "I designed an end-to-end interface for a solar farm design tool",
  tags = ["case study", "End-to-End Design", "Enterprise UX", "NDA", "2025"],
  image
}) {
  return /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 20,
      textDecoration: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 396,
      borderRadius: "var(--radius-card)",
      background: image ? `url(${image}) center/cover no-repeat` : "var(--surface-media-placeholder)",
      border: "0.56px solid rgba(255,255,255,0.2)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--text-display-sm)",
      color: "var(--navy-900)"
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "row",
      gap: 24,
      flexWrap: "wrap"
    }
  }, tags.map((t, i) => /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    key: i
  }, t))));
}
Object.assign(__ds_scope, { ProjectCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/ProjectCard.jsx", error: String((e && e.message) || e) }); }

// components/forms/ContactForm.jsx
try { (() => {
const h = React.createElement;
const EMAIL = "aisha.momand1@gmail.com";
// Web3Forms access key. It is meant to be public: it can only send mail to the inbox it was made for.
const ACCESS_KEY = "7d4ef448-fcc6-4ab3-a184-9eb46d8cd6b9";
const TIMEOUT_MS = 15000;
const EMPTY = { name: "", email: "", message: "" };
function check(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Add your name";
  if (!values.email.trim()) errors.email = "Add your email so I can reply";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter a full email address, like name@example.com";
  if (!values.message.trim()) errors.message = "Write a short message";
  return errors;
}
// onDark: for use on the navy footer. sentHeading: tag for the confirmation heading.
function ContactForm({ onDark = false, sentHeading = "h2" }) {
  const uid = React.useId();
  const [values, setValues] = React.useState(EMPTY);
  const [errors, setErrors] = React.useState({});
  const [status, setStatus] = React.useState("idle");
  const trapRef = React.useRef(null);
  const sentRef = React.useRef(null);
  const formRef = React.useRef(null);
  const [tall, setTall] = React.useState(0);
  const nameRef = React.useRef(null);
  const emailRef = React.useRef(null);
  const messageRef = React.useRef(null);
  const refs = { name: nameRef, email: emailRef, message: messageRef };
  React.useEffect(() => { if (status === "sent" && sentRef.current) sentRef.current.focus(); }, [status]);

  async function onSubmit(event) {
    event.preventDefault();
    if (status === "sending") return;
    const found = check(values);
    setErrors(found);
    const first = Object.keys(EMPTY).find(name => found[name]);
    if (first) { refs[first].current.focus(); return; }
    setStatus("sending");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: "Portfolio message from " + values.name.trim(),
          from_name: "aishamomand.com",
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          ...(trapRef.current.value ? { botcheck: true } : {})
        })
      });
      const result = await response.json();
      if (!response.ok || String(result.success) !== "true") throw new Error(result.message);
      /* the form fades out, and the thank-you keeps its height so the page never jumps */
      const form = formRef.current;
      if (form) {
        setTall(form.offsetHeight);
        if (form.animate) await form.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: "forwards" }).finished.catch(() => {});
      }
      setValues(EMPTY);
      setStatus("sent");
    } catch (error) {
      setStatus("failed");
    } finally {
      clearTimeout(timer);
    }
  }

  function field(name, label, extra) {
    const id = uid + name;
    const error = errors[name];
    const { multiline, hint, ...rest } = extra;
    const describedBy = [hint && id + "-hint", error && id + "-error"].filter(Boolean).join(" ") || undefined;
    return h("div", { className: "field" },
      h("label", { htmlFor: id }, label),
      h(multiline ? "textarea" : "input", {
        id, name, ref: refs[name], value: values[name],
        "aria-required": "true",
        "aria-invalid": error ? "true" : undefined,
        "aria-describedby": describedBy,
        onChange: event => {
          const value = event.target.value;
          setValues(current => ({ ...current, [name]: value }));
          setErrors(current => ({ ...current, [name]: undefined }));
        },
        ...rest
      }),
      hint && h("p", { className: "field-hint", id: id + "-hint" }, hint),
      error && h("p", { className: "field-error", id: id + "-error" }, error));
  }

  const dark = onDark ? " on-dark" : "";
  if (status === "sent") {
    return h("div", { className: "contact-sent" + dark, style: { boxSizing: "border-box", minHeight: tall || undefined } },
      h(sentHeading, { ref: sentRef, tabIndex: -1 }, "It\u2019s on its way to me."),
      h("p", null, "Thanks for reaching out. I\u2019ll reply to the email you shared."),
      h(__ds_scope.Button, { variant: "secondary", onClick: () => setStatus("idle") }, "Write another message"));
  }
  return h("form", { ref: formRef, className: "contact-form" + dark, onSubmit, noValidate: true, "aria-label": "Contact Aisha" },
    field("name", "Your name", { autoComplete: "name", maxLength: 160 }),
    field("email", "Your email", { type: "email", autoComplete: "email", maxLength: 160 }),
    field("message", "Message", { multiline: true, maxLength: 4000, hint: "A line or two about the role or project is plenty." }),
    h("div", { className: "contact-trap", "aria-hidden": "true" }, h("input", { ref: trapRef, type: "text", name: "_honey", tabIndex: -1, autoComplete: "off" })),
    h("div", { role: "alert" }, status === "failed" && h("p", { className: "form-error" }, "That didn\u2019t send. Your message is still here, so try once more, or email me at ", h("a", { href: "mailto:" + EMAIL }, EMAIL), ".")),
    h("div", null, h(__ds_scope.Button, { variant: onDark ? "secondary" : "primary", size: "lg", type: "submit" }, /* both words are always there, so the button never changes width */
      h("span", { style: { display: "inline-grid", textAlign: "center" } }, ["Send message", "Sending\u2026"].map((word, i) => h("span", { key: word, style: { gridArea: "1/1", visibility: (status === "sending") === !!i ? "visible" : "hidden" } }, word))))));
}
Object.assign(__ds_scope, { ContactForm });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/ContactForm.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Footer.jsx
try { (() => {
function ArrowIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("line", {
    x1: "5",
    y1: "12",
    x2: "19",
    y2: "12"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "12 5 19 12 12 19"
  }));
}
function CopyrightIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    style: {
      flexShrink: 0,
      display: "block"
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10.25"
  }), /*#__PURE__*/React.createElement("text", {
    x: "12",
    y: "15.7",
    textAnchor: "middle",
    fontSize: "11",
    fontFamily: "Georgia, serif",
    fontWeight: "600",
    fill: "currentColor",
    stroke: "none"
  }, "C"));
}
// Phosphor Icons (MIT) — Copyright (c) 2020 Phosphor Icons.
function LinkedInIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 256 256",
    fill: "currentColor",
    "aria-hidden": "true",
    style: {
      flexShrink: 0,
      display: "block"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M216,20H40A20,20,0,0,0,20,40V216a20,20,0,0,0,20,20H216a20,20,0,0,0,20-20V40A20,20,0,0,0,216,20Zm-4,192H44V44H212ZM112,176V120a12,12,0,0,1,21.43-7.41A40,40,0,0,1,192,148v28a12,12,0,0,1-24,0V148a16,16,0,0,0-32,0v28a12,12,0,0,1-24,0ZM96,120v56a12,12,0,0,1-24,0V120a12,12,0,0,1,24,0ZM68,80A16,16,0,1,1,84,96,16,16,0,0,1,68,80Z"
  }));
}
function Footer({
  heading = "Let\u2019s build clarity.",
  body = "Whether you have a complex system to untangle or a new product to launch, I can help you find the clarity in the noise.",
  showForm = true,
  linkedinHref = "https://www.linkedin.com/in/aisha-momand/",
  compact = false
}) {
  const c = compact;
  return /*#__PURE__*/React.createElement("footer", {
    className: "ds-footer",
    style: {
      background: "var(--surface-inverse)",
      padding: c ? "48px 20px" : "60px clamp(20px, 6vw, 80px)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      width: "100%",
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: showForm ? "ds-footer-main has-form" : "ds-footer-main",
    style: {
      paddingBottom: c ? 40 : 60
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: c ? 16 : 20
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      font: "var(--text-display-lg)",
      color: "var(--text-inverse)"
    }
  }, heading), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: "var(--text-body-md)",
      color: "var(--text-inverse)"
    }
  }, body), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("a", {
    className: "ds-footer-link",
    href: linkedinHref,
    target: "_blank",
    rel: "noopener",
    style: {
      font: "var(--text-label)",
      color: "var(--text-accent-on-dark)",
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      width: "max-content",
      textTransform: "uppercase",
      letterSpacing: "var(--track-label)",
      textDecoration: "none"
    }
  }, /*#__PURE__*/React.createElement(LinkedInIcon, null), "LinkedIn"))), showForm && /*#__PURE__*/React.createElement(__ds_scope.ContactForm, {
    onDark: true,
    sentHeading: "h3"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "0.56px solid var(--border-hairline)",
      padding: c ? "40px 0 0" : "60px 0",
      display: "flex",
      flexDirection: "column",
      gap: 16,
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--text-small)",
      letterSpacing: "var(--track-label)",
      color: "var(--text-inverse)",
      textTransform: "uppercase",
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      whiteSpace: "nowrap"
    }
  }, /*#__PURE__*/React.createElement(CopyrightIcon, null), " " + new Date().getFullYear() + " AISHA MOMAND"), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--text-small)",
      color: "var(--text-inverse)",
      textAlign: "left"
    }
  }, "Created with love, coffee, and the occasional existential crisis about button placement"))));
}
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Footer.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Link.jsx
try { (() => {
function Link({
  children = "Work",
  href = "#",
  active = false
}) {
  const [focused, setFocused] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);
  const underline = active || focused || hovered;
  return /*#__PURE__*/React.createElement("a", {
    href: href,
    "aria-current": active ? "page" : undefined,
    style: {
      font: "var(--text-small)",
      fontWeight: active ? 700 : 400,
      color: "var(--navy-900)",
      textDecoration: underline ? "underline" : "none",
      padding: "12px 4px",
      display: "inline-block",
      minHeight: 44,
      boxSizing: "border-box"
    },
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false)
  }, children);
}
Object.assign(__ds_scope, { Link });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Link.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.MetaField = __ds_scope.MetaField;

__ds_ns.ProjectCard = __ds_scope.ProjectCard;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.ContactForm = __ds_scope.ContactForm;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.Link = __ds_scope.Link;

})();
