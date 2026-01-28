import { Calendar, User, ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const ArticlesSection = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === 'rtl';

  // Cast items to array of objects to avoid TS errors if not inferred correctly
  const articles = (t('articlesSection.items', { returnObjects: true }) as Array<any>) || [];

  return (
    <section id="articles" className="py-24 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className={isRtl ? 'text-right' : 'text-left'}>
            <span className={`text-primary text-lg mb-2 block ${isRtl ? 'font-urdu' : 'font-sans'}`}>
              {t('articlesSection.tag')}
            </span>
            <h2 className={`text-4xl font-bold text-foreground ${isRtl ? 'font-urdu' : 'font-sans'}`}>
              {t('articlesSection.title')}
            </h2>
          </div>
          <button className={`text-primary hover:text-primary/80 flex items-center gap-2 group ${isRtl ? 'font-urdu flex-row-reverse' : 'font-sans'}`}>
            {t('articlesSection.viewAll')}
            <ArrowLeft className={`w-5 h-5 transition-transform ${isRtl ? 'rotate-180 group-hover:translate-x-1' : 'group-hover:-translate-x-1'}`} />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <article 
              key={index}
              className="group bg-white rounded-2xl border border-border overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image Placeholder */}
              <div className="h-48 bg-gray-100 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors" />
                <div className={`absolute top-4 ${isRtl ? 'right-4' : 'left-4'} bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm ${isRtl ? 'font-urdu' : 'font-sans'}`}>
                  {article.category}
                </div>
              </div>
              
              <div className="p-6">
                <div className={`flex items-center gap-4 text-xs text-muted-foreground mb-3 ${isRtl ? 'font-urdu flex-row-reverse' : 'font-sans'}`}>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    2024
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    Admin
                  </span>
                </div>
                
                <h3 className={`text-xl font-bold text-foreground mb-3 line-clamp-1 group-hover:text-primary transition-colors ${isRtl ? 'font-urdu' : 'font-sans'}`}>
                  {article.title}
                </h3>
                
                <p className={`text-muted-foreground text-sm leading-loose mb-4 line-clamp-2 ${isRtl ? 'font-urdu' : 'font-sans'}`}>
                  {article.excerpt}
                </p>
                
                <a href="#" className={`inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 ${isRtl ? 'font-urdu flex-row-reverse' : 'font-sans'}`}>
                  {t('articlesSection.readMore')}
                  <ArrowLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArticlesSection;
