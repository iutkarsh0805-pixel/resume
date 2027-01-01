import React,{useState, useEffect, useRef} from 'react'
import { useNavigate, Link } from 'react-router'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth'
import gsap from 'gsap'
import * as THREE from 'three'

const Login = () => {
    const { loading, handleLogin } = useAuth()
    const navigate = useNavigate()

    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ focusedInput, setFocusedInput ] = useState(null)
    const [ isSubmitting, setIsSubmitting ] = useState(false)
    const canvasRef = useRef(null)
    const formRef = useRef(null)

    useEffect(() => {
        if (formRef.current) {
            gsap.fromTo(formRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' })
        }

        if (!canvasRef.current) return
        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
        const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, alpha: true, antialias: true })
        renderer.setSize(window.innerWidth, window.innerHeight)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

        const geometry = new THREE.TorusKnotGeometry(10, 3, 100, 16)
        const material = new THREE.MeshBasicMaterial({ color: 0x6366f1, wireframe: true })
        const torusKnot = new THREE.Mesh(geometry, material)
        scene.add(torusKnot)

        camera.position.z = 30

        let animationFrameId
        const animate = () => {
            animationFrameId = requestAnimationFrame(animate)
            torusKnot.rotation.x += 0.005
            torusKnot.rotation.y += 0.005
            renderer.render(scene, camera)
        }
        animate()

        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight
            camera.updateProjectionMatrix()
            renderer.setSize(window.innerWidth, window.innerHeight)
        }
        window.addEventListener('resize', handleResize)

        return () => {
            window.removeEventListener('resize', handleResize)
            cancelAnimationFrame(animationFrameId)
            renderer.dispose()
        }
    }, [])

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
        return (<main className="animated-login-page"><div className="loader">Loading.......</div></main>)
    }

    return (
        <main className="animated-login-page" style={{ position: 'relative', overflow: 'hidden' }}>
            <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }} />
            <div className="bg-circles">
                <div className="circle circle-1"></div>
                <div className="circle circle-2"></div>
            </div>
            <div ref={formRef} className={`form-container ${focusedInput ? `focus-${focusedInput}` : ''}`} style={{ position: 'relative', zIndex: 1 }}>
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
                <p>Don&apos;t have an account? <Link to={"/register"} >Register</Link> </p>
            </div>
        </main>
    )
}

export default Login