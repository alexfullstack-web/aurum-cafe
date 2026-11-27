import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import InstagramIcon from '../ui/InstagramIcon';
import StylizedMap from '../ui/StylizedMap';
import { SITE, fullAddress } from '../../data/site';
import { useToast } from '../../context/ToastContext';
import './Contact.css';

const EMPTY = { name: '', email: '', message: '' };

export default function Contact() {
  const { notify } = useToast();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  // Links de contato são demonstrativos: em vez de abrir contas reais, mostram um aviso.
  const demoLink = (channel) => (e) => {
    e.preventDefault();
    notify(`Link demonstrativo: em um site real, abriria o ${channel} da cafeteria.`, { type: 'info', duration: 3400 });
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Informe seu nome.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Informe um e-mail válido.';
    if (form.message.trim().length < 10) next.message = 'Escreva uma mensagem com pelo menos 10 caracteres.';
    return next;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;
    setSent(true);
    setForm(EMPTY);
  };

  const field = (key) => ({
    id: `contact-${key}`,
    value: form[key],
    onChange: (e) => setForm((f) => ({ ...f, [key]: e.target.value })),
    'aria-invalid': Boolean(errors[key]),
    'aria-describedby': errors[key] ? `contact-${key}-error` : undefined,
  });

  return (
    <section id="contato" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionTitle eyebrow="Contato" title={<>Venha tomar um <em>café conosco</em></>} id="contact-title">
          Reserve uma mesa, encomende bolos ou tire suas dúvidas. Estamos esperando você com a cafeteira ligada.
        </SectionTitle>

        <div className="contact__grid">
          <div className="contact__info">
            <Reveal className="contact__map">
              <StylizedMap />
              <div className="contact__map-label">
                <MapPin size={16} aria-hidden="true" />
                <span>{fullAddress()}</span>
              </div>
            </Reveal>

            <div className="contact__cards">
              <Reveal className="contact-card" delay={80}>
                <Clock size={18} aria-hidden="true" />
                <div>
                  <h3>Horários</h3>
                  <ul>
                    {SITE.hours.map((h) => (
                      <li key={h.days}>
                        <span>{h.days}</span>
                        <strong>{h.time}</strong>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal className="contact-card" delay={160}>
                <Phone size={18} aria-hidden="true" />
                <div>
                  <h3>Fale com a gente</h3>
                  <ul className="contact-card__links">
                    <li>
                      <a href="#contato" onClick={demoLink('WhatsApp')}>
                        <MessageCircle size={15} aria-hidden="true" /> {SITE.whatsappDisplay}
                      </a>
                    </li>
                    <li>
                      <a href="#contato" onClick={demoLink('Instagram')}>
                        <InstagramIcon size={15} /> {SITE.instagram}
                      </a>
                    </li>
                    <li>
                      <a href="#contato" onClick={demoLink('e-mail')}>
                        <Mail size={15} aria-hidden="true" /> {SITE.email}
                      </a>
                    </li>
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal effect="zoom" delay={120} className="contact__form-wrap">
            {sent ? (
              <div className="contact__success" role="status">
                <CheckCircle2 size={44} aria-hidden="true" />
                <h3>Mensagem enviada!</h3>
                <p>
                  Isto é uma demonstração: nenhum dado foi enviado ou armazenado. Em um site real, a cafeteria receberia
                  sua mensagem.
                </p>
                <button type="button" className="contact__again" onClick={() => setSent(false)}>
                  Escrever outra mensagem
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={onSubmit} noValidate>
                <h3>Envie uma mensagem</h3>
                <p className="contact__form-note">Formulário demonstrativo — nenhum dado é enviado.</p>

                <div className="contact__field">
                  <label htmlFor="contact-name">Nome</label>
                  <input type="text" autoComplete="name" placeholder="Como podemos te chamar?" {...field('name')} />
                  {errors.name && <span id="contact-name-error" className="contact__error">{errors.name}</span>}
                </div>
                <div className="contact__field">
                  <label htmlFor="contact-email">E-mail</label>
                  <input type="email" autoComplete="email" placeholder="voce@exemplo.com" {...field('email')} />
                  {errors.email && <span id="contact-email-error" className="contact__error">{errors.email}</span>}
                </div>
                <div className="contact__field">
                  <label htmlFor="contact-message">Mensagem</label>
                  <textarea rows={4} placeholder="Reserva, encomenda, sugestão..." {...field('message')} />
                  {errors.message && <span id="contact-message-error" className="contact__error">{errors.message}</span>}
                </div>
                <button type="submit" className="contact__submit">
                  <Send size={17} aria-hidden="true" /> Enviar mensagem
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
