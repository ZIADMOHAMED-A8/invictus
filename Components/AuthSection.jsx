import { useState } from 'react'
import Styles from './AuthSection.module.css'

export default function SignIn(){
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errors, setErrors] = useState({})
    const [success, setSuccess] = useState(false)

    const validateForm = () => {
        const newErrors = {}

        if (!email) {
            newErrors.email = "Email is required"
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = "Please enter a valid email"
        }

        if (!password) {
            newErrors.password = "Password is required"
        } else if (password.length < 8) {
            newErrors.password = "Password must be at least 8 characters"
        }

        return newErrors
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const formErrors = validateForm()
        setErrors(formErrors)

        if (Object.keys(formErrors).length === 0) {
            setSuccess(true)
        } else {
            setSuccess(false)
        }
    }

    return (
        <section className={Styles.form_section}>
            <h2>Sign In</h2>
            {success && (
                <div className={`${Styles.success_message} ${Styles.show}`} role="alert">
                    Successfully signed in!
                </div>
            )}
            <form id="loginForm" noValidate onSubmit={handleSubmit}>
                <div className={Styles.form_group}>
                    <label htmlFor="email">Email Address</label>
                    <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-describedby="emailError"
                        autoComplete="email"
                        className={errors.email ? Styles.error : ''}
                    />
                    {errors.email && (
                        <span className={`${Styles.error_message} ${Styles.show}`} id="emailError" role="alert">
                            {errors.email}
                        </span>
                    )}
                </div>

                <div className={Styles.form_group}>
                    <label htmlFor="password">Password</label>
                    <input 
                        type="password" 
                        id="password" 
                        name="password" 
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        aria-describedby="passwordError"
                        autoComplete="current-password"
                        className={errors.password ? Styles.error : ''}
                    />
                    {errors.password && (
                        <span className={`${Styles.error_message} ${Styles.show}`} id="passwordError" role="alert">
                            {errors.password}
                        </span>
                    )}
                </div>

                <button type="submit">Sign In</button>
            </form>
        </section>
    )
}
