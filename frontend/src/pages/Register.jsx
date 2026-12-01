import { useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, Eye, EyeOff } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ nome: '', email: '', senha: '', confirmacao: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const requirements = [{ label: 'Pelo menos 8 caracteres', valid: form.senha.length >= 8 }, { label: 'Uma letra maiúscula e um número', valid: /[A-ZÀ-Ú]/.test(form.senha) && /\d/.test(form.senha) }]
  async function submit(event) {
    event.preventDefault(); setError('')
    if (!requirements.every((item) => item.valid)) { setError('Sua senha ainda não atende aos requisitos.'); return }
    if (form.senha !== form.confirmacao) { setError('As senhas não coincidem.'); return }
    setLoading(true)
    try { await register({ nome: form.nome.trim(), email: form.email.trim(), senha: form.senha }); navigate('/login', { state: { message: 'Cadastro enviado. Agora você pode entrar com seu e-mail e senha.' } }) }
    catch (cause) { setError(cause.message) }
    finally { setLoading(false) }
  }
  return <main className="auth-page register-page"><section className="auth-art"><div className="auth-art-top"><div className="brand-mark"><BookOpen size={19} /></div><span>Organizador de Estudos</span></div><div className="art-copy"><span className="art-kicker">UM LUGAR PARA COMEÇAR</span><h1>Seus objetivos merecem <em>espaço.</em></h1><p>Organize as ideias, encontre seu ritmo e celebre cada etapa.</p></div><div className="art-quote"><span>✳</span><p>Pequenos hábitos.<br />Grandes possibilidades.</p><div className="quote-line" /></div><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /></section><section className="auth-form-side"><div className="auth-form-wrap register-wrap"><div className="auth-mobile-brand"><div className="brand-mark"><BookOpen size={18} /></div><span>Organizador de Estudos</span></div><Link className="back-link" to="/login"><ArrowLeft size={15} /> Voltar ao login</Link><span className="eyebrow">VAMOS COMEÇAR</span><h2>Crie sua conta.</h2><p className="auth-subtitle">Leva só um minutinho para preparar seu espaço.</p><form className="form-stack auth-form" onSubmit={submit}><label className="field-label">Nome completo<input autoComplete="name" required minLength="3" maxLength="100" value={form.nome} onChange={(event) => setForm({ ...form, nome: event.target.value })} placeholder="Como podemos te chamar?" /></label><label className="field-label">E-mail<input type="email" autoComplete="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="voce@exemplo.com" /></label><label className="field-label">Senha<div className="password-input"><input type={showPassword ? 'text' : 'password'} autoComplete="new-password" required value={form.senha} onChange={(event) => setForm({ ...form, senha: event.target.value })} placeholder="Crie uma senha" /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label><div className="password-rules">{requirements.map((item) => <span key={item.label} className={item.valid ? 'rule-valid' : ''}><Check size={13} />{item.label}</span>)}</div><label className="field-label">Confirmar senha<input type="password" autoComplete="new-password" required value={form.confirmacao} onChange={(event) => setForm({ ...form, confirmacao: event.target.value })} placeholder="Digite a senha novamente" /></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-primary auth-submit" disabled={loading}>{loading ? <><span className="spinner" /> Criando...</> : <>Criar minha conta <ArrowRight size={17} /></>}</button></form><p className="auth-switch">Já tem uma conta? <Link to="/login">Entrar</Link></p></div><span className="auth-footer">ORGANIZA+ · ROTINA ACADÊMICA COM LEVEZA</span></section></main>
}