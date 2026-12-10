// Entry for backup.html: the backup slides (src/backup-slides.js) as their own deck.
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { backupSlides, backupTitle } from './backup-slides.js';
import './styles.css';

createRoot(document.getElementById('root')).render(<App deck={backupSlides} title={backupTitle} kind="backup" />);
