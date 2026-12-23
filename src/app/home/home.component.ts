import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface ServiceItem {
  name: string;
  price?: string;
  subNote?: string;
}

export interface ServiceCategory {
  id: string;
  formValue: string;
  title: string;
  icon: string;
  image: string;
  featured?: boolean;
  offerNote?: string;
  items: ServiceItem[];
}

export interface Stat {
  value: string;
  label: string;
  icon: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface PhoneContact {
  label: string;
  phone: string;
}

export interface WhyFeature {
  icon: string;
  title: string;
  desc: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  menuOpen = false;
  toggleMenu(): void { this.menuOpen = !this.menuOpen; }
  closeMenu(): void { this.menuOpen = false; }

  @HostListener('window:resize', ['$event'])
  onResize(event: UIEvent): void {
    const win = event.target as Window;
    if (win && win.innerWidth > 768 && this.menuOpen) {
      this.menuOpen = false;
    }
  }

  showScrollTop = false;

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.showScrollTop = window.pageYOffset > 400;
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  scrollTo(sectionId: string): void {
    this.closeMenu();
    const el = document.getElementById(sectionId);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }

  readonly brandName = 'आदित्य हेअर अँड ब्युटी युनिसेक्स सलून';
  readonly brandSubtitle = 'Amrut Jadhav • Makeup Studio & Academy • सांगली';
  readonly phone1 = '9011922771';
  readonly phone2 = '8109199171';
  readonly phone3 = '9209802039';
  readonly instagramHandle = 'aditya_hair&makeup1117';
  readonly instagramUrl = 'https://www.instagram.com/aditya_hair&makeup1117/';
  readonly facebookHandle = 'amrut jadhav';
  readonly facebookUrl = 'https://www.facebook.com/search/top?q=amrut%20jadhav';
  readonly youtubeHandle = '@amrutjadhav3219';
  readonly youtubeUrl = 'https://www.youtube.com/@amrutjadhav3219';
  readonly addressLine1 = 'गाळा नं. ४, गोल्डन पर्ल अपार्टमेंट,';
  readonly addressLine2 = 'बापट मळ्या जवळ, रेव्हिन्यू कॉलनी, सांगली.';
  readonly whatsappUrl = `https://wa.me/91${this.phone1}?text=${encodeURIComponent('नमस्कार, मला आदित्य हेअर अँड ब्युटी युनिसेक्स सलूनच्या ऑफर्स आणि अपॉइंटमेंटबाबत माहिती हवी आहे.')}`;
  readonly makeupWhatsappUrl = `https://wa.me/91${this.phone1}?text=${encodeURIComponent('नमस्कार, मला कार्यक्रमासाठी / ब्रायडल मेकअप ऑर्डर बुक करायची आहे.')}`;
  readonly mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Golden+Pearl+Apartment+Near+Bapat+Mala+Revenue+Colony+Sangli';
  readonly currentYear = new Date().getFullYear();

  phoneContacts: PhoneContact[] = [
    { label: 'मुख्य संपर्क', phone: '9011922771' },
    { label: 'अपॉइंटमेंट', phone: '8109199171' },
    { label: 'मेकअप बुकिंग', phone: '9209802039' }
  ];

  stats: Stat[] = [
    { value: '10+', label: 'वर्षांचा अनुभव', icon: '✨' },
    { value: '3000+', label: 'समाधानी ग्राहक', icon: '💖' },
    { value: '18+', label: 'स्पेशल ऑफर्स व सेवा', icon: '🎁' },
    { value: '100%', label: 'ब्रायडल व इव्हेंट मेकअप', icon: '💄' }
  ];

  serviceCategories: ServiceCategory[] = [
    {
      id: 'hair',
      formValue: 'Hair Styling & Spa',
      title: 'हेअर सेवा (Hair)',
      icon: '💇‍♀️',
      image: 'assets/services/hair-styling.jpg',
      offerNote: '✨ सर्व पॅकेजमध्ये प्रोफेशनल स्टायलिंग व ब्रँडेड प्रॉडक्ट्सचा वापर.',
      items: [
        { name: 'हेअर कट + हेअर स्पा + ब्लो ड्राय', price: 'रु. ८९९/-' },
        { name: 'हेअर कट + डी-टॅन + हँड वॅक्स', price: 'रु. १,०००/-' },
        { name: 'हेअर वॉश + ब्लो ड्राय', price: 'रु. ३००/-' }
      ]
    },
    {
      id: 'color',
      formValue: 'Global Hair Color',
      title: 'ग्लोबल कलर (Global Color)',
      icon: '🎨',
      image: 'assets/services/hair-color.jpg',
      offerNote: '🎁 फ्री – आयब्रो + हेअर कट + ब्लो ड्राय + हेअर वॉश',
      items: [
        { name: "लोरियल (L'Oréal) ग्लोबल कलर", price: 'रु. २,५००/-' },
        { name: 'मॅट्रिक्स (Matrix) ग्लोबल कलर', price: 'रु. १,५००/-' },
        { name: 'वेल्ला (Wella) ग्लोबल कलर', price: 'रु. २,०००/-' }
      ]
    },
    {
      id: 'treatment',
      formValue: 'Hair Treatment',
      title: 'हेअर ट्रिटमेंट (Hair Treatment)',
      icon: '💆‍♀️',
      image: 'assets/services/hair-treatment.jpg',
      offerNote: '🌟 बूटॉक्स ट्रिटमेंटसोबत फ्री होम केअर प्रॉडक्ट!',
      items: [
        { name: 'प्लेक्स ट्रिटमेंट फॉर ड्राय अॅन्ड डॅमेज हेअर', price: 'रु. १,५००/-' },
        { name: 'डँड्रफ ट्रिटमेंट + डी-टॅन', price: 'रु. ७००/-' },
        { name: 'स्मूथनिंग / स्ट्रेटनिंग', subNote: 'कोणतेही केस', price: 'रु. ३,९९९/-' },
        { name: 'बूटॉक्स ट्रिटमेंट', subNote: 'कोणतेही केस • फ्री होम केअर प्रॉडक्ट', price: 'रु. ६,९९९/-' }
      ]
    },
    {
      id: 'skin',
      formValue: 'Skin & Facial',
      title: 'स्किन व फेशियल (Skin)',
      icon: '🧖‍♀️',
      image: 'assets/services/skin-facial.jpg',
      offerNote: '💖 तेजस्वी व निखळ त्वचेसाठी निवडक फेशियल कॉम्बो ऑफर्स.',
      items: [
        { name: 'फेशियल', subNote: 'फ्री आयब्रो + अंडरआर्म्स', price: 'रु. ९९९/-' },
        { name: 'रिच फिल फेशियल', subNote: 'फ्री आयब्रो + अंडरआर्म्स', price: 'रु. ७९९/-' },
        { name: 'फेशियल + डी-टॅन + हँड वॅक्स', price: 'रु. १,४९९/-' },
        { name: 'पोटली फेशियल फॉर पिगमेंटेशन', subNote: 'फ्री आयब्रो + हँडवॅक्स', price: 'रु. १,५००/-' },
        { name: 'इअर लॉब ट्रिटमेंट + डी-टॅन', price: 'रु. १,२००/-' }
      ]
    },
    {
      id: 'waxing',
      formValue: 'Waxing',
      title: 'वॅक्सिंग सेवा (Waxing)',
      icon: '🌸',
      image: 'assets/services/waxing-care.jpg',
      offerNote: '🧼 सुरक्षित, स्वच्छ व हायजेनिक वॅक्सिंग सेवा.',
      items: [
        { name: 'फुल्ल हँडवॅक्स + लेगवॅक्स + अंडरआर्म्स', price: 'रु. ६९९/-' },
        { name: 'रिकावॅक्स – फुल्ल हँडवॅक्स + लेगवॅक्स', price: 'रु. ९९९/-' }
      ]
    },
    {
      id: 'makeup',
      formValue: 'Bridal / Event Makeup',
      title: 'मेकअप व ब्रायडल सेवा',
      icon: '💄',
      image: 'assets/services/bridal-makeup.jpg',
      featured: true,
      offerNote: '👑 सर्व कार्यक्रमांच्या मेकअप ऑर्डर्स स्विकारल्या जातील!',
      items: [
        { name: 'ब्रायडल मेकअप (लग्न समारंभ)', price: 'बुकिंगनुसार' },
        { name: 'साखरपुडा / एंगेजमेंट मेकअप', price: 'बुकिंगनुसार' },
        { name: 'हळद, संगीत व रिसेप्शन लूक', price: 'बुकिंगनुसार' },
        { name: 'पार्टी व सणासुदीचा मेकअप', price: 'बुकिंगनुसार' },
        { name: 'फॅशन हेअरस्टाईल व साडी ड्रेपिंग', price: 'बुकिंगनुसार' }
      ]
    }
  ];

  whyFeatures: WhyFeature[] = [
    { icon: '👑', title: 'अनुभवी मेकअप आर्टिस्ट', desc: 'Amrut Jadhav (AJ) यांच्या मार्गदर्शनाखाली प्रोफेशनल हेअर व मेकअप सेवा.' },
    { icon: '🧴', title: 'ओरिजिनल ब्रँडेड प्रॉडक्ट्स', desc: "L'Oréal, Matrix, Wella आणि सुरक्षित स्किनकेअर प्रॉडक्ट्सचा वापर." },
    { icon: '🎁', title: 'सणासुदीच्या स्पेशल ऑफर्स', desc: 'महिला व गृहिणींसाठी खास कॉम्बो पॅकेजेस आणि मोफत अॅड-ऑन सेवा.' },
    { icon: '🧼', title: 'स्वच्छ व हायजेनिक स्टुडिओ', desc: 'प्रत्येक ग्राहकासाठी स्वच्छ उपकरणे आणि आरामदायक वातावरण.' },
    { icon: '💄', title: 'सर्व कार्यक्रमांचे मेकअप', desc: 'लग्न, साखरपुडा, हळद, संगीत व पार्टीसाठी वेळेवर मेकअप ऑर्डर्स.' },
    { icon: '💰', title: 'योग्य व पारदर्शक दर', desc: 'परवडणाऱ्या किमतीत उच्च दर्जाची सलून आणि ब्युटी ट्रीटमेंट.' }
  ];

  testimonials: Testimonial[] = [
    {
      name: 'प्रियांका पाटील',
      role: 'रेव्हिन्यू कॉलनी, सांगली',
      text: 'माझ्या हेअर बूटॉक्स ट्रिटमेंटचा रिझल्ट अप्रतिम आला! सोबत होम केअर प्रॉडक्टही फ्री मिळाले. स्टाफ खूप छान आणि प्रेमळ आहे.',
      rating: 5
    },
    {
      name: 'स्नेहल देशमुख',
      role: 'ब्रायडल क्लायंट',
      text: 'लग्नासाठीचा मेकअप आणि साडी ड्रेपिंग येथे करून घेतले. खूप नॅचरल आणि क्लासी लूक मिळाला. सर्वांनी खूप कौतुक केले!',
      rating: 5
    },
    {
      name: 'मनीषा कुलकर्णी',
      role: 'गृहिणी, सांगली',
      text: 'फेशियल आणि ग्लोबल कलरची ऑफर खूप फायदेशीर आहे. योग्य दरात इतकी चांगली व स्वच्छ सेवा सांगलीत मिळणे खरंच आनंददायी आहे.',
      rating: 5
    }
  ];

  formData = { name: '', phone: '', service: '', message: '' };
  formSubmitted = false;

  getServiceWhatsAppUrl(serviceTitle: string): string {
    const text = `नमस्कार, मला "${serviceTitle}" या सेवेच्या ऑफर व अपॉइंटमेंटबाबत माहिती हवी आहे.`;
    return `https://wa.me/91${this.phone1}?text=${encodeURIComponent(text)}`;
  }

  inquireService(cat: ServiceCategory): void {
    this.formData.service = cat.formValue;
    this.scrollTo('contact');
  }

  onSubmit(): void {
    if (!this.formData.name || !this.formData.phone) return;
    this.formSubmitted = true;
    const text = `नमस्कार, मी ${this.formData.name}. मोबाईल: ${this.formData.phone}. सेवा: ${this.formData.service || 'सामान्य चौकशी / अपॉइंटमेंट'}. संदेश: ${this.formData.message || '-'}`;
    const waUrl = `https://wa.me/91${this.phone1}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
    setTimeout(() => {
      this.formSubmitted = false;
      this.formData = { name: '', phone: '', service: '', message: '' };
    }, 3000);
  }

  ngOnInit(): void {}
}
