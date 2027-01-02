import React,{useState} from 'react'
import { useNavigate, Link } from 'react-router'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth'

const Register = () => {

    const navigate = useNavigate()
    const [ username, setUsername ] = useState("")
    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ focusedInput, setFocusedInput ] = useState(null)
    const [ isSubmitting, setIsSubmitting ] = useState(false)

    const {loading,handleRegister} = useAuth()
    
    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)
        try {
            await handleRegister({username,email,password})
            navigate("/")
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
                <h1>Create Account</h1>

                <form onSubmit={handleSubmit}>

                    <div className={`input-group ${focusedInput === 'username' ? 'focused' : ''} ${username ? 'has-value' : ''}`}>
                        <label htmlFor="username">Username</label>
                        <input
                            value={username}
                            onChange={(e) => { setUsername(e.target.value) }}
                            onFocus={() => setFocusedInput('username')}
                            onBlur={() => setFocusedInput(null)}
                            type="text" id="username" name='username' placeholder='Enter username' required />
                    </div>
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
                        {isSubmitting ? 'Creating Account...' : 'Register'}
                    </button>

                </form>

                <p>Already have an account? <Link to={"/login"} >Login</Link> </p>
            </div>
        </main>
    )
}

export default Register