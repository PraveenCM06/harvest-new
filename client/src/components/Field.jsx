import { useId } from 'react';

export default function Field({ label, as: Tag = 'input', children, hint, error, id, className = '', ...props}){
    const autoId = useId();
        const filedId = id || autoId;
        const hintId = hint ? `${fieldId}-hint` : undefined;
        const errorId = error ? `${fieldId}-error` : undefined;
        const describedBy = [props['aria-describedby'], hintId, errorId].filter(Boolean).join(' ') || undefined;
        
        return(
            <div className={`field ${className}`}>
                <label htmlFor={fieldId}>
                    {label}
                    {props.required && (
                        <span className='req' area-hidden="true">
                            {' '}
                            *
                        </span>
                    )}
                </label>
                <Tag id={fieldId} {...props} aria-describedby={describedBy} aria-invalid={error ? true : undefined}>
                    {children}
                </Tag>
                {hint && <small id={hintId}>{hint}</small>}
                {error && (
                    <small id={errorId} className="field-error">
                    {error}
                    </small>
                )}
             </div>
        );
}