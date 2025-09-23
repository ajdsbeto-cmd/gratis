

import React, { useState, useEffect, useCallback } from 'react';

// --- DATA STRUCTURE & INITIAL STATE ---
interface Testimonial {
  text: string;
  author: string;
  imageUrl: string;
}

interface LandingPageData {
  // General
  primaryColor: string;
  backgroundColor: string;
  textColor: string;
  headingColor: string;
  buttonTextColor: string;
  fontFamily: string;
  bodyFontSize: number;
  headingScale: number;
  // Header
  productName: string;
  heroImageUrl: string;
  headerOverlayColor: string;
  headerOverlayOpacity: number;
  headerBlur: number;
  social: {
    tiktok: string;
    instagram: string;
    facebook: string;
    kwai: string;
  };
  contact: {
    phone: string;
    email: string;
  };
  // Product Section
  productImageUrl: string;
  productTitle: string;
  productDescription1: string;
  productDescription2: string;
  // CTA
  ctaButtonText: string;
  ctaButtonLink: string;
  // Testimonials
  testimonialsTitle: string;
  testimonials: Testimonial[];
  // Footer
  footerText: string;
}

const initialData: LandingPageData = {
    primaryColor: '#e800b3', // Vibrant Pink/Magenta
    backgroundColor: '#10101a', // Deep Indigo/Near Black
    textColor: '#d1d5db', // Light Gray
    headingColor: '#00f5d4', // Vibrant Cyan
    buttonTextColor: '#ffffff',
    fontFamily: "'Poppins', sans-serif",
    bodyFontSize: 16,
    headingScale: 1.5,
    productName: 'NEXUS BEATS',
    heroImageUrl: 'https://picsum.photos/seed/vibrantabstract/1920/1080',
    headerOverlayColor: '#000000',
    headerOverlayOpacity: 0.2,
    headerBlur: 5,
    social: {
        tiktok: '#',
        instagram: '#',
        facebook: '#',
        kwai: '#',
    },
    contact: {
        phone: '+55 (11) 98765-4321',
        email: 'contato@nexusbeats.com',
    },
    productImageUrl: 'https://picsum.photos/seed/colorfulheadphones/600/600',
    productTitle: 'A Revolução Sonora Chegou!',
    productDescription1: 'Experimente o som do futuro com os <strong>Nexus Beats</strong>. Áudio espacial imersivo, cancelamento de ruído quântico e um design que parece ter saído de um filme de ficção científica. <strong>Sua realidade nunca mais será a mesma.</strong>',
    productDescription2: 'Com 72 horas de bateria e conexão neural-sync, ele não é apenas um fone de ouvido, é uma extensão da sua mente. Garanta o seu antes que o futuro chegue sem você.',
    ctaButtonText: 'GARANTIR O FUTURO AGORA!',
    ctaButtonLink: '#',
    testimonialsTitle: 'O que os pioneiros estão dizendo:',
    testimonials: [
        { text: '"É como ouvir as cores pela primeira vez. Minha mente explodiu! Totalmente surreal."', author: '- J. Nova', imageUrl: 'https://picsum.photos/seed/user1/100/100' },
        { text: '"Cancelei o barulho do universo e finalmente consegui focar. A produtividade foi para a estratosfera."', author: '- Dra. K. Orion', imageUrl: 'https://picsum.photos/seed/user2/100/100' },
        { text: '"O design é incrível, parece uma jóia do futuro. E o som... sem palavras. Apenas... uau."', author: '- M. Cygnus', imageUrl: 'https://picsum.photos/seed/user3/100/100' },
    ],
    footerText: '&copy; 2024 Nexus Beats Inc. Viajando na velocidade do som.',
};


// --- HTML TEMPLATE GENERATOR ---
const generateHtml = (data: LandingPageData): string => {
    const hexToRgb = (hex: string) => {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    };

    const rgb = hexToRgb(data.headerOverlayColor);
    const headerBgColor = rgb ? `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${data.headerOverlayOpacity})` : 'rgba(0,0,0,0.2)';

    return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Página de Vendas - ${data.productName}</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700;900&family=Poppins:wght@400;600;700&display=swap');
        
        body { 
            font-family: ${data.fontFamily}; 
            font-size: ${data.bodyFontSize}px;
            margin: 0; 
            background-color: ${data.backgroundColor}; 
            color: ${data.textColor};
            scroll-behavior: smooth;
            text-shadow: 0 0 2px rgba(209, 213, 219, 0.1);
        }

        h1, h2, h3, h4, h5, h6 {
            color: ${data.headingColor};
            text-shadow: 0 0 8px ${data.headingColor}40;
        }

        .hero-section { position: relative; text-align: center; color: white; height: 70vh; min-height: 500px; display: flex; align-items: center; justify-content: center; overflow: hidden; }
        .hero-image-container { position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: -1; }
        .hero-image { width: 100%; height: 100%; object-fit: cover; filter: contrast(1.2) saturate(1.3); }
        .header-content { 
            background-color: ${headerBgColor};
            padding: 2rem; 
            border-radius: 15px; 
            backdrop-filter: blur(${data.headerBlur}px); 
            max-width: 90%; 
            border: 1px solid ${data.primaryColor}50; 
        }
        .product-name { 
            font-family: 'Montserrat', sans-serif; 
            font-size: calc(clamp(2.5rem, 5vw, 4rem) * ${data.headingScale / 1.5}); 
            margin-bottom: 1rem; 
            font-weight: 900; 
            letter-spacing: 3px; 
            color: ${data.headingColor};
            text-shadow: 0 0 5px #fff, 0 0 10px #fff, 0 0 15px ${data.headingColor}, 0 0 20px ${data.headingColor};
        }
        .social-buttons a { color: white; margin: 0 12px; font-size: 1.8rem; text-decoration: none; transition: transform 0.3s, color 0.3s, text-shadow 0.3s; display: inline-flex; align-items: center; justify-content: center; }
        .social-buttons a:hover { 
            transform: scale(1.2) translateY(-2px); 
            color: ${data.headingColor}; 
            text-shadow: 0 0 10px ${data.headingColor};
        }
        .social-button .text-icon {
            font-weight: 900;
            font-family: 'Montserrat', sans-serif;
            font-size: 1.6rem;
            line-height: 1;
        }
        .contact-info { margin-top: 1.5rem; display: flex; flex-direction: column; gap: 0.5rem; }
        .contact-info a { color: #f0f0f0; text-decoration: none; margin: 0 1rem; font-size: 1rem; transition: color 0.3s; }
        .contact-info a:hover { color: ${data.primaryColor}; }
        main { padding: 3rem 1rem; max-width: 1200px; margin: auto; }
        section { margin-bottom: 4rem; }
        .product-section { display: flex; align-items: center; gap: 3rem; flex-wrap: wrap; }
        .product-image { max-width: 100%; flex: 1 1 400px; border-radius: 15px; transition: transform 0.4s ease, filter 0.4s ease; border: 2px solid ${data.primaryColor}80; filter: saturate(1.2); }
        .product-image:hover { transform: scale(1.03); filter: saturate(1.4); }
        .product-description { flex: 1 1 400px; }
        .product-description h2 { font-size: calc(clamp(1.8rem, 4vw, 2.5rem) * ${data.headingScale / 1.5}); font-weight: 700; margin-bottom: 1rem; }
        .product-description p { line-height: 1.7; }
        strong { color: ${data.primaryColor}; }
        .call-to-action { text-align: center; margin: 3rem 0; }
        .buy-button { 
            background: linear-gradient(45deg, ${data.primaryColor}, #ff007f); 
            color: ${data.buttonTextColor}; 
            padding: 1.2rem 3rem; 
            text-decoration: none; 
            font-size: 1.5rem; 
            font-weight: bold; 
            border-radius: 50px; 
            transition: transform 0.3s, box-shadow 0.3s; 
            display: inline-block; 
            box-shadow: 0 0 15px ${data.primaryColor}80, 0 0 25px ${data.primaryColor}50; 
            border: none; 
            text-transform: uppercase;
        }
        .buy-button:hover { 
            transform: scale(1.05) translateY(-3px); 
            box-shadow: 0 0 25px ${data.primaryColor}, 0 0 40px ${data.primaryColor}80; 
        }
        .testimonials-section { text-align: center; }
        .testimonials-section h2 { font-size: calc(clamp(1.8rem, 4vw, 2.5rem) * ${data.headingScale / 1.5}); font-weight: 700; margin-bottom: 2rem;}
        .testimonials-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; margin-top: 2rem; }
        .testimonial-card { 
            background: rgba(23, 23, 33, 0.7); 
            backdrop-filter: blur(10px);
            padding: 2rem; 
            border-radius: 15px; 
            box-shadow: 0 8px 16px rgba(0,0,0,0.4); 
            text-align: left; 
            border: 1px solid ${data.primaryColor}60;
            border-top: 4px solid;
            border-image: linear-gradient(to right, ${data.headingColor}, ${data.primaryColor}) 1;
        }
        .testimonial-author { display: flex; align-items: center; gap: 15px; margin-top: 1rem; }
        .testimonial-author img { width: 50px; height: 50px; border-radius: 50%; object-fit: cover; border: 2px solid ${data.headingColor};}
        .client-name { font-weight: 600; color: #eee; }
        .footer-section { background: #0a0a14; color: white; text-align: center; padding: 3rem 1rem; border-top: 1px solid ${data.headingColor}40;}
        .footer-content { max-width: 1200px; margin: auto; }
        .footer-content p { margin-bottom: 1.5rem; }
        .footer-content a { color: #f0f0f0; transition: color 0.3s; }
        .footer-content a:hover { color: ${data.primaryColor}; }
        .footer-social { margin-bottom: 1.5rem; }
        .footer-social .social-buttons a { font-size: 1.5rem; }
    </style>
</head>
<body>
    <header class="hero-section">
        <div class="hero-image-container">
            <img src="${data.heroImageUrl}" alt="Banner promocional do produto" class="hero-image" id="heroImage">
        </div>
        <div class="header-content">
            <h1 class="product-name">${data.productName}</h1>
            <div class="social-buttons">
                <a href="${data.social.tiktok}" class="social-button tiktok" aria-label="TikTok" target="_blank" rel="noopener noreferrer"><i class="fab fa-tiktok"></i></a>
                <a href="${data.social.instagram}" class="social-button instagram" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><i class="fab fa-instagram"></i></a>
                <a href="${data.social.facebook}" class="social-button facebook" aria-label="Facebook" target="_blank" rel="noopener noreferrer"><i class="fab fa-facebook-f"></i></a>
                <a href="${data.social.kwai}" class="social-button kwai" aria-label="Kwai" target="_blank" rel="noopener noreferrer"><span class="text-icon">K</span></a>
            </div>
            <div class="contact-info">
                <a href="tel:${data.contact.phone}" aria-label="Telefone para contato"><i class="fas fa-phone"></i> ${data.contact.phone}</a>
                <a href="mailto:${data.contact.email}" aria-label="E-mail para contato"><i class="fas fa-envelope"></i> ${data.contact.email}</a>
            </div>
        </div>
    </header>
    <main>
        <section class="product-section">
            <img src="${data.productImageUrl}" alt="Imagem principal do produto" class="product-image">
            <div class="product-description">
                <h2>${data.productTitle}</h2>
                <p>${data.productDescription1}</p>
                <p>${data.productDescription2}</p>
            </div>
        </section>
        <section class="call-to-action">
            <a href="${data.ctaButtonLink}" class="buy-button" target="_blank" rel="noopener noreferrer">${data.ctaButtonText}</a>
        </section>
        <section class="testimonials-section">
            <h2>${data.testimonialsTitle}</h2>
            <div class="testimonials-grid">
                ${data.testimonials.map(t => `
                <div class="testimonial-card">
                    <p>${t.text}</p>
                    <div class="testimonial-author">
                        <img src="${t.imageUrl}" alt="Foto de perfil de ${t.author}">
                        <p class="client-name">${t.author}</p>
                    </div>
                </div>
                `).join('')}
            </div>
        </section>
    </main>
    <footer class="footer-section">
        <div class="footer-content">
            <p>${data.footerText}</p>
            <div class="social-buttons footer-social">
                 <a href="${data.social.tiktok}" class="social-button tiktok" aria-label="TikTok" target="_blank" rel="noopener noreferrer"><i class="fab fa-tiktok"></i></a>
                <a href="${data.social.instagram}" class="social-button instagram" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><i class="fab fa-instagram"></i></a>
                <a href="${data.social.facebook}" class="social-button facebook" aria-label="Facebook" target="_blank" rel="noopener noreferrer"><i class="fab fa-facebook-f"></i></a>
                 <a href="${data.social.kwai}" class="social-button kwai" aria-label="Kwai" target="_blank" rel="noopener noreferrer"><span class="text-icon">K</span></a>
            </div>
            <div class="contact-info footer-contact">
                <a href="tel:${data.contact.phone}" aria-label="Telefone para contato"><i class="fas fa-phone"></i> ${data.contact.phone}</a>
                <a href="mailto:${data.contact.email}" aria-label="E-mail para contato"><i class="fas fa-envelope"></i> ${data.contact.email}</a>
            </div>
        </div>
    </footer>
</body>
</html>
`};

// --- UI COMPONENTS ---
const InputField: React.FC<{ label: string; value: string | number; name: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; type?: string, step?: string, min?: string, max?: string }> = ({ label, value, name, onChange, type = 'text', ...props }) => (
    <div className="mb-4">
        <label className="block text-slate-400 text-sm font-bold mb-2">{label}</label>
        <input type={type} name={name} value={value} onChange={onChange} className="shadow appearance-none border rounded w-full py-2 px-3 bg-slate-800 border-slate-600 text-slate-200 leading-tight focus:outline-none focus:ring-2 focus:ring-cyan-500" {...props} />
    </div>
);

const TextAreaField: React.FC<{ label: string; value: string; name: string; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; rows?: number }> = ({ label, value, name, onChange, rows = 4 }) => (
    <div className="mb-4">
        <label className="block text-slate-400 text-sm font-bold mb-2">{label}</label>
        <textarea name={name} value={value} onChange={onChange} rows={rows} className="shadow appearance-none border rounded w-full py-2 px-3 bg-slate-800 border-slate-600 text-slate-200 leading-tight focus:outline-none focus:ring-2 focus:ring-cyan-500" />
    </div>
);

const LOCAL_STORAGE_KEY = 'landingPageEditorData';

declare const pako: any;

const App: React.FC = () => {
    const [data, setData] = useState<LandingPageData>(() => {
        try {
            const urlParams = new URLSearchParams(window.location.search);
            const sharedData = urlParams.get('data');

            if (sharedData) {
                // Decode from URL-safe Base64
                let base64 = sharedData.replace(/-/g, '+').replace(/_/g, '/');
                while (base64.length % 4) {
                    base64 += '=';
                }
                const binaryString = atob(base64);
                const compressed = new Uint8Array(binaryString.length).map((_, i) => binaryString.charCodeAt(i));
                const jsonString = pako.inflate(compressed, { to: 'string' });
                // Clear the URL parameter to avoid re-loading from it on every change
                window.history.replaceState({}, document.title, window.location.pathname);
                return JSON.parse(jsonString);
            }

            const savedData = localStorage.getItem(LOCAL_STORAGE_KEY);
            return savedData ? JSON.parse(savedData) : initialData;
        } catch (error) {
            console.error("Failed to load data, falling back to initial.", error);
            // In case of error (e.g., bad link), remove the param and load default.
            window.history.replaceState({}, document.title, window.location.pathname);
            localStorage.removeItem(LOCAL_STORAGE_KEY);
            return initialData;
        }
    });

    const [htmlCode, setHtmlCode] = useState<string>('');
    const [activePanel, setActivePanel] = useState<string | null>(null);
    const [copyButtonText, setCopyButtonText] = useState('Copiar Código');
    const [saveButtonText, setSaveButtonText] = useState('Salvar Alterações');
    const [shareModal, setShareModal] = useState<{ link: string; copied: boolean } | null>(null);

    useEffect(() => {
        setHtmlCode(generateHtml(data));
    }, [data]);

    const handleDataChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const isNumber = type === 'number' || type === 'range';
        setData(prev => ({ ...prev, [name]: isNumber ? parseFloat(value) : value }));
    }, []);
    
    const handleNestedChange = useCallback((e: React.ChangeEvent<HTMLInputElement>, parent: keyof LandingPageData, child: string) => {
        const { value } = e.target;
        setData(prev => ({
            ...prev,
            [parent]: {
                // @ts-ignore
                ...prev[parent],
                [child]: value,
            },
        }));
    }, []);

    const handleTestimonialChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index: number) => {
        const { name, value } = e.target;
        setData(prev => {
            const newTestimonials = [...prev.testimonials];
            // @ts-ignore
            newTestimonials[index][name as keyof Testimonial] = value;
            return { ...prev, testimonials: newTestimonials };
        });
    }, []);

    const handleDownload = () => {
        const blob = new Blob([htmlCode], { type: 'text/html' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'index.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(htmlCode);
        setCopyButtonText('Copiado!');
        setTimeout(() => setCopyButtonText('Copiar Código'), 2000);
    };

    const handleSave = () => {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
        setSaveButtonText('Salvo!');
        setTimeout(() => setSaveButtonText('Salvar Alterações'), 2000);
    };

    const handleReset = () => {
        if(window.confirm("Tem certeza que deseja restaurar para o padrão? Todas as alterações salvas serão perdidas.")){
            localStorage.removeItem(LOCAL_STORAGE_KEY);
            setData(initialData);
        }
    };

    const handleGenerateLink = () => {
        try {
            const jsonString = JSON.stringify(data);
            const compressed = pako.deflate(jsonString);
            
            let binaryString = '';
            for (let i = 0; i < compressed.length; i++) {
                binaryString += String.fromCharCode(compressed[i]);
            }

            const base64 = btoa(binaryString);
            const urlSafeBase64 = base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
            
            const link = `${window.location.origin}${window.location.pathname}?data=${urlSafeBase64}`;
            setShareModal({ link, copied: false });
        } catch (error) {
            console.error("Failed to generate share link", error);
            alert("Ocorreu um erro ao gerar o link. Tente novamente.");
        }
    };


    const toolbarItems = [
        { id: 'general', icon: 'fa-palette', label: 'Geral' },
        { id: 'header', icon: 'fa-heading', label: 'Cabeçalho' },
        { id: 'product', icon: 'fa-box-open', label: 'Produto' },
        { id: 'cta', icon: 'fa-shopping-cart', label: 'Botão' },
        { id: 'testimonials', icon: 'fa-star', label: 'Depoimentos' },
        { id: 'footer', icon: 'fa-file-alt', label: 'Rodapé' },
    ];

    const renderPanelContent = () => {
        switch (activePanel) {
            case 'general':
                return <>
                    <InputField label="Cor Primária" name="primaryColor" type="color" value={data.primaryColor} onChange={handleDataChange} />
                    <InputField label="Cor de Fundo" name="backgroundColor" type="color" value={data.backgroundColor} onChange={handleDataChange} />
                    <InputField label="Cor do Texto Principal" name="textColor" type="color" value={data.textColor} onChange={handleDataChange} />
                    <InputField label="Cor dos Títulos" name="headingColor" type="color" value={data.headingColor} onChange={handleDataChange} />
                    <InputField label="Cor do Texto do Botão" name="buttonTextColor" type="color" value={data.buttonTextColor} onChange={handleDataChange} />
                    <InputField label="Tamanho da Fonte Base (px)" name="bodyFontSize" type="number" value={data.bodyFontSize} onChange={handleDataChange} />
                    <InputField label={`Escala dos Títulos (${data.headingScale}x)`} name="headingScale" type="range" min="1" max="2.5" step="0.1" value={data.headingScale} onChange={handleDataChange} />
                </>;
            case 'header':
                return <>
                    <InputField label="Nome do Produto" name="productName" value={data.productName} onChange={handleDataChange} />
                    <InputField label="URL da Imagem de Fundo" name="heroImageUrl" value={data.heroImageUrl} onChange={handleDataChange} />
                    <InputField label="Cor da Sobreposição" name="headerOverlayColor" type="color" value={data.headerOverlayColor} onChange={handleDataChange} />
                    <InputField label={`Opacidade da Sobreposição (${data.headerOverlayOpacity})`} name="headerOverlayOpacity" type="range" min="0" max="1" step="0.05" value={data.headerOverlayOpacity} onChange={handleDataChange} />
                    <InputField label={`Desfoque do Fundo (${data.headerBlur}px)`} name="headerBlur" type="range" min="0" max="20" step="1" value={data.headerBlur} onChange={handleDataChange} />
                    <InputField label="Link TikTok" name="tiktok" value={data.social.tiktok} onChange={(e) => handleNestedChange(e, 'social', 'tiktok')} />
                    <InputField label="Link Instagram" name="instagram" value={data.social.instagram} onChange={(e) => handleNestedChange(e, 'social', 'instagram')} />
                    <InputField label="Link Facebook" name="facebook" value={data.social.facebook} onChange={(e) => handleNestedChange(e, 'social', 'facebook')} />
                    <InputField label="Link Kwai" name="kwai" value={data.social.kwai} onChange={(e) => handleNestedChange(e, 'social', 'kwai')} />
                    <InputField label="Telefone" name="phone" value={data.contact.phone} onChange={(e) => handleNestedChange(e, 'contact', 'phone')} />
                    <InputField label="Email" name="email" value={data.contact.email} onChange={(e) => handleNestedChange(e, 'contact', 'email')} />
                </>;
            case 'product':
                return <>
                    <InputField label="URL da Imagem do Produto" name="productImageUrl" value={data.productImageUrl} onChange={handleDataChange} />
                    <InputField label="Título da Seção" name="productTitle" value={data.productTitle} onChange={handleDataChange} />
                    <TextAreaField label="Descrição Parágrafo 1 (aceita HTML)" name="productDescription1" value={data.productDescription1} onChange={handleDataChange} />
                    <TextAreaField label="Descrição Parágrafo 2 (aceita HTML)" name="productDescription2" value={data.productDescription2} onChange={handleDataChange} />
                </>;
            case 'cta':
                return <>
                    <InputField label="Texto do Botão" name="ctaButtonText" value={data.ctaButtonText} onChange={handleDataChange} />
                    <InputField label="Link do Botão" name="ctaButtonLink" value={data.ctaButtonLink} onChange={handleDataChange} />
                </>;
            case 'testimonials':
                return <>
                    <InputField label="Título da Seção" name="testimonialsTitle" value={data.testimonialsTitle} onChange={handleDataChange} />
                    {data.testimonials.map((t, i) => (
                        <div key={i} className="p-3 my-4 border border-slate-700 rounded-md">
                            <h4 className="font-bold text-cyan-400 mb-2">Depoimento {i + 1}</h4>
                            <InputField label="URL da Imagem" name="imageUrl" value={t.imageUrl} onChange={(e) => handleTestimonialChange(e, i)} />
                            <TextAreaField label="Texto" name="text" value={t.text} onChange={(e) => handleTestimonialChange(e, i)} />
                            <InputField label="Autor" name="author" value={t.author} onChange={(e) => handleTestimonialChange(e, i)} />
                        </div>
                    ))}
                </>;
            case 'footer':
                 return <InputField label="Texto do Rodapé (aceita HTML)" name="footerText" value={data.footerText} onChange={handleDataChange} />;
            default: return null;
        }
    };

    return (
        <main className="bg-slate-900 flex flex-col h-screen font-sans text-white">
            <header className="w-full bg-slate-900/80 backdrop-blur-sm p-2 border-b-2 border-cyan-500/50 flex justify-between items-center z-20 shadow-lg shadow-cyan-500/10 flex-wrap gap-2">
                <div className="flex items-center gap-2 sm:gap-4 pl-2">
                   <h1 className="text-lg font-bold text-cyan-400 hidden sm:block">
                      <i className="fas fa-edit mr-2"></i>Editor Visual
                   </h1>
                   {toolbarItems.map(item => (
                       <button 
                         key={item.id} 
                         onClick={() => setActivePanel(activePanel === item.id ? null : item.id)} 
                         title={item.label} 
                         className={`px-3 py-2 rounded-md transition-all duration-200 text-sm sm:text-base ${activePanel === item.id ? 'bg-cyan-600 shadow-md shadow-cyan-500/30' : 'bg-slate-700 hover:bg-slate-600'}`}
                       >
                           <i className={`fas ${item.icon}`}></i>
                           <span className="hidden md:inline-block ml-2">{item.label}</span>
                       </button>
                   ))}
                </div>
                <div className="flex items-center gap-2 pr-2">
                    <button onClick={handleGenerateLink} title="Gerar Link" className="px-3 py-2 rounded-md transition-colors bg-teal-600 hover:bg-teal-500 text-sm sm:text-base">
                        <i className="fas fa-link"></i>
                        <span className="hidden md:inline-block ml-2">Gerar Link</span>
                    </button>
                    <button onClick={handleSave} title="Salvar Alterações" className="px-3 py-2 rounded-md transition-colors bg-blue-600 hover:bg-blue-500 text-sm sm:text-base w-40">
                        <i className="fas fa-save"></i>
                        <span className="ml-2">{saveButtonText}</span>
                    </button>
                    <button onClick={handleReset} title="Restaurar Padrão" className="px-3 py-2 rounded-md transition-colors bg-red-600 hover:bg-red-500 text-sm sm:text-base">
                        <i className="fas fa-undo"></i>
                    </button>
                    <button onClick={handleDownload} title="Baixar HTML" className="px-3 py-2 rounded-md transition-colors bg-green-600 hover:bg-green-500 text-sm sm:text-base">
                        <i className="fas fa-download"></i>
                        <span className="hidden md:inline-block ml-2">Baixar</span>
                    </button>
                    <button onClick={handleCopy} title="Copiar Código" className="px-3 py-2 rounded-md transition-colors bg-purple-600 hover:bg-purple-500 sm:w-36 text-sm sm:text-base">
                        <i className="fas fa-copy"></i>
                        <span className="hidden sm:inline-block ml-2">{copyButtonText}</span>
                    </button>
                </div>
            </header>

            {/* Editing Panel Dropdown */}
            <div 
                className={`w-full bg-slate-800/90 backdrop-blur-sm shadow-lg transition-all duration-300 ease-in-out overflow-hidden z-10 ${activePanel ? 'max-h-screen p-4 border-b border-slate-700' : 'max-h-0'}`}
            >
                <div className="max-w-4xl mx-auto">
                   <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-cyan-400">Editar {toolbarItems.find(i => i.id === activePanel)?.label}</h3>
                        <button onClick={() => setActivePanel(null)} className="p-2 rounded-full hover:bg-slate-700 transition-colors"><i className="fas fa-times"></i></button>
                    </div>
                   <div className="max-h-[50vh] overflow-y-auto pr-2">
                      {renderPanelContent()}
                   </div>
                </div>
            </div>
            
            <div className="flex-1 p-2 bg-slate-800/50 min-h-0">
                <iframe
                    srcDoc={htmlCode}
                    title="Live Preview"
                    sandbox="allow-scripts allow-same-origin"
                    className="w-full h-full bg-white rounded-md border-2 border-slate-700 shadow-lg"
                />
            </div>

            {/* Share Modal */}
            {shareModal && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={() => setShareModal(null)}>
                    <div className="bg-slate-800 rounded-lg p-6 shadow-2xl shadow-cyan-500/20 max-w-lg w-full border border-slate-700" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-cyan-400">Compartilhe sua Página</h3>
                            <button onClick={() => setShareModal(null)} className="p-2 rounded-full hover:bg-slate-700 transition-colors"><i className="fas fa-times"></i></button>
                        </div>
                        <p className="text-slate-400 mb-4 text-sm">Copie o link abaixo para compartilhar sua página personalizada. Qualquer pessoa com este link verá a versão que você criou.</p>
                        <div className="flex gap-2">
                            <input type="text" readOnly value={shareModal.link} className="flex-1 shadow appearance-none border rounded w-full py-2 px-3 bg-slate-900 border-slate-600 text-slate-200 leading-tight focus:outline-none focus:ring-2 focus:ring-cyan-500" />
                            <button onClick={() => {
                                navigator.clipboard.writeText(shareModal.link);
                                setShareModal(prev => prev ? { ...prev, copied: true } : null);
                            }} className={`px-4 py-2 rounded-md transition-colors text-sm sm:text-base w-32 ${shareModal.copied ? 'bg-green-600' : 'bg-cyan-600 hover:bg-cyan-500'}`}>
                                <i className={`fas ${shareModal.copied ? 'fa-check' : 'fa-copy'}`}></i>
                                <span className="ml-2">{shareModal.copied ? 'Copiado!' : 'Copiar'}</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
};

export default App;