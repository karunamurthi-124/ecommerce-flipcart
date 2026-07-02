import { useState } from 'react';

export default function LoginPasswordToggle({
    value,
    onChange,
    onBlur,
    placeholder,
    onPasswordTypeChange,
}) {
    const [show, setShow] = useState(false);

    return (
        <div className="mb-3">
            <label htmlFor="password" className="form-label">
                Password
            </label>

            <div className="position-relative">
                <input
                    id="password"
                    type={show ? 'text' : 'password'}
                    className="form-control pe-5"
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    placeholder={placeholder}
                    autoComplete="current-password"
                />

                <button
                    type="button"
                    className="btn btn-link position-absolute top-50 end-0 translate-middle-y"
                    aria-label={show ? 'Hide password' : 'Show password'}
                    onClick={() => {
                        setShow((s) => !s);
                        if (typeof onPasswordTypeChange === 'function') {
                            onPasswordTypeChange(!show);
                        }
                    }}
                    style={{ textDecoration: 'none' }}
                >
                    <i className={show ? 'bi bi-eye-slash' : 'bi bi-eye'} />
                </button>
            </div>
        </div>
    );
}

