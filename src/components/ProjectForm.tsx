import { useState } from 'react';
import styles from './ProjectForm.module.css';

interface ProjectFormProps {
  submitLabel: string;
  onSubmit: (name: string, color: string) => void;
  onCancel: () => void;
  initialName?: string;
  initialColor?: string;
}

export default function ProjectForm({
  submitLabel,
  onSubmit,
  onCancel,
  initialName = '',
  initialColor = '#3b82f6'
}: ProjectFormProps) {
  const [name, setName] = useState(initialName);
  const [color, setColor] = useState(initialColor);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSubmit(name, color);
      setName('');
      setColor('#3b82f6');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nom du projet"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className={styles.input}
        autoFocus
      />
      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
        className={styles.colorPicker}
      />
      <div className={styles.buttons}>
        <button type="submit" className={styles.submitBtn}>
          {submitLabel}
        </button>
        <button type="button" onClick={onCancel} className={styles.cancelBtn}>
          Annuler
        </button>
      </div>
    </form>
  );
}

