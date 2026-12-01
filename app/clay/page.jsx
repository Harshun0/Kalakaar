'use client';

import ClayDioramaCatalog from '@/components/ClayDioramaCatalog';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import '@/app/styles/clay-diorama.css';

export default function ClayCatalogPage() {
    return (
        <main style={{ minHeight: '100vh', background: 'var(--bg-color)' }}>
            <Navbar />
            <div style={{ paddingTop: '100px' }}>
                <ClayDioramaCatalog />
            </div>
            <footer className="main-footer">
                <Footer />
            </footer>
        </main>
    );
}
