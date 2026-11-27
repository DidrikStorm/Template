export default function Layout({ children }) {
    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap');
        
        :root {
          --font-serif: 'Cormorant Garamond', Georgia, serif;
          --font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          
          /* Warm Romantic Wedding Palette */
          --color-cream: #FAF7F2;
          --color-cream-soft: #F5EFEB;
          --color-card-bg: #FFFFFF;
          --color-rose-tint: #FDF6F3;
          --color-champagne: #D6A87C;
          --color-champagne-light: #E8CDB2;
          --color-terracotta: #A45B47;
          --color-espresso: #3D322A;
          --color-warm-body: #695A50;
          --color-warm-muted: #9E8E81;
          --color-sage: #8A9A86;
          --color-border: #EADBCE;
          --color-gold: #C99B67;
        }
        
        html, body {
          overflow-x: clip;
          scroll-behavior: smooth;
          background-color: var(--color-cream);
          color: var(--color-warm-body);
        }
        
        body {
          font-family: var(--font-sans);
          line-height: 1.6;
        }
        
        .font-serif {
          font-family: var(--font-serif);
        }

        ::selection {
          background-color: #EEDCD0;
          color: #3D322A;
        }
      `}</style>
            {children}
        </>
    );
}