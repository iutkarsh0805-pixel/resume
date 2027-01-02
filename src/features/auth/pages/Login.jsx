import React,{useState} from 'react'
import { useNavigate, Link } from 'react-router'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth'

const Login = () => {
    const { loading, handleLogin } = useAuth()
    const navigate = useNavigate()

    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ focusedInput, setFocusedInput ] = useState(null)
    const [ isSubmitting, setIsSubmitting ] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)
        try {
            await handleLogin({email,password})
            navigate('/')
        } finally {
            setIsSubmitting(false)
        }
    }

    if(loading){
        return (<main className="animated-login-page dramatic-page"><div className="loader">Loading.......</div></main>)
    }

    return (
        <main className="animated-login-page dramatic-page">
            <div className="bg-circles">
                <div className="circle circle-1"></div>
                <div className="circle circle-2"></div>
                <div className="circle circle-3"></div>
            </div>
            <div className={`form-container ${focusedInput ? `focus-${focusedInput}` : ''}`}>
                <h1 className="ironman-title">Ironman</h1>
                <h1>Welcome Back</h1>
                <form onSubmit={handleSubmit}>
                    <div className={`input-group ${focusedInput === 'email' ? 'focused' : ''} ${email ? 'has-value' : ''}`}>
                        <label htmlFor="email">Email</label>
                        <input
                            value={email}
                            onChange={(e) => { setEmail(e.target.value) }}
                            onFocus={() => setFocusedInput('email')}
                            onBlur={() => setFocusedInput(null)}
                            type="email" id="email" name='email' placeholder='Enter email address' required />
                    </div>
                    <div className={`input-group ${focusedInput === 'password' ? 'focused' : ''} ${password ? 'has-value' : ''}`}>
                        <label htmlFor="password">Password</label>
                        <input
                            value={password}
                            onChange={(e) => { setPassword(e.target.value) }}
                            onFocus={() => setFocusedInput('password')}
                            onBlur={() => setFocusedInput(null)}
                            type="password" id="password" name='password' placeholder='Enter password' required />
                    </div>
                    <button className={`button primary-button ${isSubmitting ? 'submitting' : ''}`} disabled={isSubmitting}>
                        {isSubmitting ? 'Logging in...' : 'Login'}
                    </button>
                </form>
                <p>Don't have an account? <Link to={"/register"} >Register</Link> </p>
            </div>
        </main>
    )
}

export default Login