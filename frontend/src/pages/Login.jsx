import { useState } from 'react'
import { ArrowRight, BookOpen, Eye, EyeOff, Sparkles } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Login() {
  const { login, enterDemo } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', senha: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  async function submit(event) {
    event.preventDefault(); setLoading(true); setError('')
    try { await login(form); navigate('/') }
    catch (cause) { setError(cause.message) }
    finally { setLoading(false) }
  }
  return <main className="auth-page"><section className="auth-art"><div className="auth-art-top"><div className="brand-mark"><BookOpen size={19} /></div><span>Organizador de Estudos</span></div><div className="art-copy"><span className="art-kicker"><Sparkles size={14} /> SEU TEMPO, DO SEU JEITO</span><h1>Aprender também é saber <em>pausar.</em></h1><p>Um espaço gentil para transformar planos em pequenos passos possíveis.</p></div><div className="art-quote"><span>“</span><p>O progresso não precisa ser perfeito.<br />Só precisa ser seu.</p><div className="quote-line" /></div><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /></section><section className="auth-form-side"><div className="auth-form-wrap"><div className="auth-mobile-brand"><div className="brand-mark"><BookOpen size={18} /></div><span>Organizador de Estudos</span></div><span className="eyebrow">BEM-VINDA DE VOLTA</span><h2>Seu próximo passo<br />começa aqui.</h2><p className="auth-subtitle">Entre para continuar sua jornada de estudos.</p>{location.state?.message && <div className="notice notice-success">{location.state.message}</div>}<form className="form-stack auth-form" onSubmit={submit}><label className="field-label">E-mail<input type="email" autoComplete="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="voce@exemplo.com" /></label><label className="field-label">Senha<div className="password-input"><input type={showPassword ? 'text' : 'password'} autoComplete="current-password" minLength="6" required value={form.senha} onChange={(event) => setForm({ ...form, senha: event.target.value })} placeholder="Sua senha" /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-primary auth-submit" disabled={loading}>{loading ? <><span className="spinner" /> Entrando...</> : <>Entrar <ArrowRight size={17} /></>}</button></form><div className="auth-divider"><span>ou</span></div><button className="button button-outline demo-button" onClick={() => { enterDemo(); navigate('/') }}>Explorar demonstração <ArrowRight size={16} /></button><p className="demo-caption">Acesso visual com dados temporários, sem conexão com o banco.</p><p className="auth-switch">Ainda não tem uma conta? <Link to="/cadastro">Criar cadastro</Link></p></div><span className="auth-footer">ORGANIZA+ · ROTINA ACADÊMICA COM LEVEZA</span></section></main>
}