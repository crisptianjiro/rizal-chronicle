const chapters = [
  { id: "birth", title: "Seed of a Nation", date: "1861 · Calamba",
    images: [
      { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR2FtX8Vu6uL5sJg7SijTkLDqOdxCLO3KREw&s", caption: "Young José", text: "Born June 19, 1861 as José Protacio Rizal Mercado y Alonso Realonda. His mother Teodora vowed to the Virgin of Antipolo for a safe delivery – a pilgrimage he would fulfill at age 7. The name 'Protacio' honors Saint Joseph, the putative father of Jesus." },
      { src: "https://www.davestravelcorner.com/wp-blog/wp-content/uploads/2020/03/Rizal-Calamba-Philippines-6.jpg", caption: "Rizal Shrine, Calamba", text: "Baptized on June 22, 1861 at St. John the Baptist Church by Fr. Rufino Collantes; godfather Fr. Pedro Casañas. His baptismal certificate was destroyed in an 1862 fire, later restored with help of eyewitnesses and Fr. Leoncio Lopez, a friend of the Mercado family." },
      { src: "https://scontent.fmnl33-4.fna.fbcdn.net/v/t39.30808-6/480460782_963272662562444_8548593471562137489_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=7b2446&_nc_ohc=XwkOK0bLAm4Q7kNvwH2tgzW&_nc_oc=AdqU-xGSEyl7AAPgxQih2TmruL3Ul17zOove0EGmGZA4wh9Hq-LFIFegRsOeC_8aIyU&_nc_zt=23&_nc_ht=scontent.fmnl33-4.fna&_nc_gid=QtIBYRu5R0ooep9WOP5L5A&_nc_ss=7a389&oh=00_Af02ovq20aXHuTmeFhaCTyIDWDV8E-HJ8codv2g5vcR0Hg&oe=69DD2856", caption: "The Rizal Family", text: "Brother Paciano became his second father and mentor. His mother Teodora taught him the alphabet at 3 and the Story of the Moth – about a moth that died drawn to a flame – which taught him sacrifice. Rizal would later record this story in his diary under the pen name 'P. Jacinto'." }
    ],
    extra: "His full name includes Mercado (father's surname) and Realonda (mother's adopted surname). At age 8, he wrote 'Sa Aking Mga Kabata', urging love for one's native tongue. His mother's unjust imprisonment in 1872 (forced to walk 50 km from Biñan to Sta. Cruz) and the martyrdom of Gomburza on Feb 17, 1872 sowed early seeds of nationalism.",
    keyDates: "📅 Born: June 19, 1861 | ✍️ First poem at 8 | 🕯️ Mother's imprisonment 1872 | 🕊️ Gomburza execution Feb 17, 1872"
  },
  { id: "family", title: "Roots & Influences", date: "Family · Ancestry · Childhood",
    images: [
      { src: "https://pilipinomirror.com/wp-content/uploads/2022/02/1-128.jpg", caption: "Teodora Alonso", text: "Mother (1827-1911) – his first teacher, a woman of culture and refinement. She was imprisoned for 2.5 years on false charges of conspiring to poison her sister-in-law. Rizal was 11 at the time. She taught him to read Spanish from 'Amigo de los Niños'." },
      { src: "https://kahimyang.com/resources-10/leonora_rivera_at_15.jpg", caption: "Leonor Rivera", text: "Muse behind Maria Clara. Rizal had 11 siblings: Saturnina (Neneng), Paciano (ñor Paciano), Narcisa (Sisa), Olympia (Ypia), Lucia, Maria (Biang), Concepcion (Concha – died at 3, Rizal's first sorrow), Josefa (Panggoy), Trinidad (Trining), Soledad (Choleng)." },
      { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnbo4KzNytSSLA9oh-yzTlkYZgf1Os3dZckQ&s", caption: "Paciano Rizal", text: "Brother and second father (1851-1930). He accompanied Rizal to Biñan, funded his European studies, and was a close associate of Fr. Jose Burgos. Paciano was deported to Bohol simply for being Rizal's brother-in-law (through Saturnina's husband)." }
    ],
    extra: "The Mercado line: Chinese ancestor Domingo Lamco adopted 'Mercado' (meaning 'market') in 1731. The Alonso line traces to Rajah Lakandula, the last native king of Tondo, and Japanese ancestry through Eugenio Ursua. In 1849, Gov. Claveria’s decree led Francisco Mercado to choose the surname 'Rizal' (from 'rical' – green field or new pasture). Rizal’s childhood: pony named Alipato, big black dog Usman, loved molding animals from clay and wax, could draw a flying bird without lifting his pencil. He also performed magic tricks – disappearing a coin, cutting a rope falsely, untying a handkerchief.",
    keyDates: "👨‍👩‍👧‍👦 11 siblings | 🐉 Chinese & Japanese ancestry | 🐴 Alipato & Usman | 🎨 Child artist & magician"
  },
  { id: "earlyedu", title: "Forging the Mind", date: "1869–1872 · Biñan & Manila",
    images: [
      { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL1bnSA5-gV3tzxwxOVLF5Sj_oszUypRSSfw&s", caption: "First Formal Schooling in Biñan", text: "Rizal’s first formal schooling in Biñan under Justiniano Aquino Cruz, a strict teacher. He excelled and learned painting from old Juancho, the teacher's father-in-law. Rizal defeated a bully named Pedro in a fight using wrestling taught by his uncle Manuel." },
      { src: "https://userscontent2.emaze.com/images/9cab4fbf-20f8-47ae-afe0-804793d274ce/a3f82516-0029-4ee6-897a-a7366c1e8e7cimage5.jpeg", caption: "Private Tutors", text: "Private tutors: Maestro Celestino (first), Lucas Padua (second), and Leon Monroy (third, taught Latin & Spanish). After Monroy’s death, his parents sent him to Biñan. He left Biñan on Dec 17, 1870 after a year and a half." },
      { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSve4Xgry4D1gqnEXoXiODoOkReigTqVipT-Q&s", caption: "Student Years in Biñan", text: "At Biñan, he surpassed classmates in Spanish, Latin, and other subjects. He lost an arm wrestling match to Andres Salandanan. He was the best student in school." }
    ],
    extra: "His mother taught him to read Spanish from 'Amigo de los Niños'. The Story of the Moth – about a moth that died drawn to flame – taught him sacrifice. At 11, he witnessed his mother's arrest and the execution of Gomburza (Fathers Mariano Gomez, Jose Burgos, Jacinto Zamora) on February 17, 1872, which deeply radicalized him. He would later dedicate El Filibusterismo to these three martyred priests.",
    keyDates: "🏫 1869: Biñan school | 📚 Private tutors | ✍️ Story of the Moth | ⚖️ Gomburza execution 1872"
  },
  { id: "higheredu", title: "Higher Education & Life Abroad", date: "1872–1885 · Manila & Madrid",
    images: [
      { src: "https://images.saymedia-content.com/.image/t_share/MTc2MjY4ODI0Mjc2OTAzMTAy/education-in-the-philippines-jose-rizal-in-ateneo.jpg", caption: "Ateneo Municipal (1872-1877)", text: "Initially refused admission by Fr. Magin Ferrando due to late registration and sickly appearance, but helped by Manuel Xerez Burgos (nephew of Fr. Burgos). He boarded at Caraballo St. (first year), then No. 6 Calle Magallanes (second to third year), then inside Ateneo campus (fourth year). He became 'emperor' of the Carthaginian empire, graduating with highest honors (sobresaliente) and 5 gold medals." },
      { src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiK9T2AltyGiWDbRw59g19JETHolYM1mwgT1tOT6IZamgJpNLmJxGAxO3WQqWX8MlmmPBhpXiR9o3_E6mSSRw84IGfuWTqyn6bWsKjj9BrlmtklNDq7rhRv0e7AK7ByQdhwVDMoCjLEIXM/s1600/ustmain.jpg", caption: "University of Santo Tomas (1877-1882)", text: "Studied Philosophy and Letters (Cosmology, Metaphysics, Theodicy, History of Philosophy), then shifted to Medicine to cure his mother's failing eyesight. He experienced racial discrimination from Dominican professors. He was one of only 7 students who remained in Medicine out of an original batch of 24. His grades were mostly Bueno or Notable." },
      { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1ZzEoQ1FTII8MqxxhPGmaSY3TW4LI37n_IA&s", caption: "Madrid (1882-1885)", text: "Enrolled at Universidad Central de Madrid. Earned Licentiate in Medicine (June 21, 1884) and Licentiate in Philosophy and Letters (June 19, 1885) with sobresaliente. Also studied painting and sculpture at San Fernando Academy of Fine Arts, and took private lessons in French, German, English. He practiced fencing and shooting at San Fernando Hall of Arms." }
    ],
    extra: "At Ateneo, his first professor was Fr. Jose Bech, described as 'a bit crazy' but effective. Later, Fr. Francisco de Paula Sanchez became his favorite teacher – a 'model of uprightness' who honed his poetry. Rizal joined the Marian Congregation and the Academy of Spanish Literature and Natural Sciences. He carved an image of the Virgin from batikuling wood using a pocketknife. He wrote 'A La Juventud Filipina' (1879) – first great Spanish poem by a Filipino – and won a gold ring for 'El Consejo de los Dioses' (1880), defeating Spanish writers. He also took a surveying course at Ateneo, passing at age 17 but receiving his title only on Nov 25, 1881 (when he reached legal age). His secret mission, outlined by Paciano: observe European life, languages, customs, governments, and prepare to liberate the Filipino people.",
    keyDates: "🏅 1877: BA from Ateneo | 📜 1879: 'To the Filipino Youth' | 🩺 1884: Licentiate in Medicine | ✍️ 1885: Licentiate in Philosophy | 🔫 Secret mission to Europe"
  },
  { id: "travels", title: "Eyes on the World", date: "1882–1887 · Europe",
    images: [
      { src: "https://upload.wikimedia.org/wikipedia/commons/7/74/Ilustrados_1890.jpg", caption: "Madrid", text: "Joined the Propaganda Movement. He wrote essays and poems advocating reforms. He also studied ophthalmology to cure his mother's cataracts." },
      { src: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Jos%C3%A9_Rizal_historical_marker_at_Bergheimer_Stra%C3%9Fe_20%2C_Heidelberg%2C_Germany.jpg", caption: "Heidelberg", text: "Wrote 'A las flores de Heidelberg', a nostalgic poem about the flowers of Germany. He completed Noli Me Tangere in Berlin in 1887, with the help of his friend Maximo Viola who financed the printing." },
      { src: "https://philippineculturaleducation.com.ph/wp-content/uploads/2017/10/sk-blumentritt-ferdinand.jpg", caption: "Ferdinand Blumentritt", text: "His close friendship with the Austrian ethnologist enriched his perspective. They corresponded extensively. Blumentritt became a key defender of Rizal and his novels." }
    ],
    extra: "He traveled to Paris, worked as an assistant to Dr. Louis de Wecker (ophthalmologist). He also visited London, Brussels, and other cities. He mastered 22 languages. His secret mission remained: observe European governments and prepare for the liberation of the Philippines.",
    keyDates: "✍️ 1882: Madrid | 🩺 1885: Medicine degree | 📖 1887: Noli Me Tangere published"
  },
  { id: "novels", title: "Noli & El Fili", date: "1887 · 1891",
    images: [
      { src: "https://scontent.fmnl33-4.fna.fbcdn.net/v/t39.30808-6/483488014_971375285085138_4998093122102563946_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=111&ccb=1-7&_nc_sid=7b2446&_nc_ohc=V4pXFa9y2XEQ7kNvwGw9bLI&_nc_oc=Ado4l1h6ak85p3EPu-6ZkyUJOJcMvKBNDlSRycMSuh4Lai-VXCJJamlxFwZNbYZryQbgWKfhCGTKdAUdW81w7zls&_nc_zt=23&_nc_ht=scontent.fmnl33-4.fna&_nc_gid=AOPtA-yFKoMkX1w_hHDvTQ&_nc_ss=7a389&oh=00_Af3WCCqXu2Gm-eNoRAt4HSkOmO-g7DvtkKGxjMxYx9Ajmw&oe=69DC004D", caption: "Noli Me Tangere", text: "Published in Berlin, 1887. Exposed social cancer under Spanish rule. Banned immediately but smuggled into the Philippines. Rizal returned to Calamba in August 1887 to operate on his mother's eyes and opened a medical clinic." },
      { src: "https://online.fliphtml5.com/aoamm/cmpm/files/large/885a8054eb92fff1b53b0279d91f47e8.webp?1684653368", caption: "El Filibusterismo", text: "The darker sequel, 1891. Dedicated to Gomburza. Advocates radical change. Rizal wrote most of it in Brussels and London." },
      { src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgdecms2Yaw_NU6JIJC58jfRVeHNQles-MFYbXMmP6M9QnPNZmM3xQSIdGgSkSb1gBaV2Abk1sRoef5yIB5lOFZYCEF-hm5jSm4x4rRmvyM9EyuUH7Tbg1hJ2dL5q3_aatASIXplXzfQHg/s1600/20180120_141600_HDR-01.jpeg", caption: "Maria Clara", text: "The characters became archetypes. His pen was mightier than the sword. The novels awakened a people and sealed his fate." }
    ],
    extra: "The novels awakened a people and sealed his fate. They remain the cornerstone of Filipino national consciousness. Rizal's own family suffered persecution because of his writings.",
    keyDates: "✍️ 1887: Noli | 📕 1891: El Fili | 🚫 Banned by authorities"
  },
  { id: "dapitan", title: "Exile, Yet Unbroken", date: "1892–1896 · Dapitan",
    images: [
      { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Rizal_Shrine%2C_Dapitan_City_%28Features_and_Structures%29_11.JPG/1280px-Rizal_Shrine%2C_Dapitan_City_%28Features_and_Structures%29_11.JPG", caption: "Rizal Shrine, Dapitan", text: "Deported in 1892 after the founding of La Liga Filipina. Despite isolation, he built a school, practiced medicine, and served the community. He also constructed a water system for the town." },
      { src: "https://essc.org.ph/content/wp-content/uploads/2015/11/jose_rizal.jpg", caption: "Rizal's house and school", text: "He taught local boys reading, writing, mathematics, and sciences. He also practiced scientific farming and engineering." },
      { src: "https://rizal.raphaelmarco.com/static/files/josephine-bracken2.jpg", caption: "Josephine Bracken", text: "He met Josephine Bracken, an Irish woman, during his final years. They lived as common-law partners. She assisted him in his medical work." }
    ],
    extra: "Exile could not silence his mind; he continued to serve his fellow men. He won a lottery and used the proceeds to improve the town. He also corresponded with European scholars, including Blumentritt, and continued his scientific studies.",
    keyDates: "🏫 1892: Arrival | 🏥 Built school & water system | ❤️ Josephine Bracken"
  },
  { id: "trial", title: "The Final Dawn: Trial & Execution", date: "October - December 30, 1896",
    images: [
      { src: "https://www.panaynews.net/wp-content/uploads/2020/01/Jose-Rizal-1.jpg", caption: "Arrest and Imprisonment", text: "After returning to Manila from Europe, Rizal was arrested on October 6, 1896, for sedition and conspiracy. He was held in Fort Santiago, awaiting trial." },
      { src: "https://kahimyang.com/resources-13/the-trial-of-jose-rizal.jpg", caption: "The Military Trial", text: "From December 11 to 26, 1896, a court martial convicted Rizal on trumped-up charges of rebellion. He was allowed a defense but the verdict was predetermined. The prosecution presented fabricated evidence linking him to the Katipunan revolution." },
      { src: "https://www.rappler.com/tachyon/r3-assets/612F469A6EA84F6BAE882D2B94A4B421/img/21C2778340224375AAF91E1CF38B3689/rename.jpg", caption: "Marriage to Josephine Bracken", text: "Hours before his execution, at 6:30 AM on December 30, 1896, Rizal married Josephine Bracken in a Catholic ceremony at Fort Santiago, with the agreement of the Jesuits. It was his final comfort." },
      { src: "https://pepealas.wordpress.com/wp-content/uploads/2018/12/mi-c39altimo-adic393s.jpg?w=469", caption: "Mi Último Adiós", text: "The night before his death, Rizal wrote his farewell poem, hidden in an alcohol burner. It was smuggled to his family and became a national treasure. The poem begins 'Adiós, Patria adorada, región del sol querida...'" },
      { src: "https://kahimyang.com/resources-7/the-execution-of-rizal.jpg", caption: "The Execution", text: "At 7:03 AM on December 30, 1896, Rizal was shot by a firing squad at Bagumbayan (now Luneta Park). His last words were 'Consummatum est.' (It is finished.) His martyrdom ignited the Philippine Revolution." },
      { src: "https://media.assettype.com/gulfnews%2Fimport%2F2022%2F12%2F30%2FPhilippine-Hero-Jose-Rizal-_17e0bfd9492_large.jpg", caption: "Legacy and Martyrdom", text: "Rizal's execution sparked the Philippine Revolution. He remains the foremost national hero, his writings and sacrifice inspiring generations. His remains are interred at the Rizal Monument in Luneta." }
    ],
    extra: "After the Katipunan revolt in August 1896, Rizal was arrested while en route to Cuba to serve as a military doctor. He was imprisoned at Fort Santiago and subjected to a farcical trial by a military court. Despite his eloquent defense, he was convicted of sedition and rebellion. He wrote his final poem, 'Mi Último Adiós', and his manifesto condemning the revolution. He also penned a letter to his family and a farewell to his countrymen. At 6:30 AM on December 30, 1896, he married Josephine Bracken in a Catholic ceremony. He was executed at 7:03 AM. His death united the Filipino people, and the revolution continued under Bonifacio and Aguinaldo. Rizal's ideals of education, reforms, and peaceful change, though not fully realized in his lifetime, became the foundation of Philippine nationalism.",
    keyDates: "⚖️ Arrest: Oct 6, 1896 | 📜 Trial: Dec 11-26, 1896 | 💍 Marriage to Josephine: Dec 30, 1896 | 🔫 Execution: 7:03 AM Dec 30, 1896 | ✍️ Mi Último Adiós | 🌟 National hero"
  }
];


let currentChapterIdx = 0;
let unlocked = [0];           
let bottomReached = false;
let journeyCompleted = false;
let activeSlideIdx = 0;
let observer = null;
let isAnimating = false;

// DOM elements
const stageContent = document.getElementById('stageContent');
const prevBtn = document.getElementById('prevChapterBtn');
const nextBtn = document.getElementById('nextChapterBtn');
const counterSpan = document.getElementById('stageCounter');
const timelineDiv = document.getElementById('timelineScroll');
const journeyContainer = document.getElementById('journeyContainer');
const timelineSection = document.getElementById('timelineSection');
const completionDiv = document.getElementById('completionPage');
const quizDiv = document.getElementById('quizPage');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const homeNav = document.getElementById('homeNavBtn');


function setCardOrientation(cardInnerElement, slideIndex) {
  if (!cardInnerElement) return;
  if (slideIndex % 2 === 0) {
    cardInnerElement.classList.remove('image-right');
    cardInnerElement.classList.add('image-left');
  } else {
    cardInnerElement.classList.remove('image-left');
    cardInnerElement.classList.add('image-right');
  }
}

function updateCardContent(chapter, slideIdx) {
  const slide = chapter.images[slideIdx];
  if (!slide) return;
  const imgEl = document.getElementById('foldCardImage');
  const captionEl = document.getElementById('foldCardCaption');
  const textEl = document.getElementById('foldCardText');
  if (imgEl) imgEl.src = slide.src;
  if (captionEl) captionEl.innerText = slide.caption;
  if (textEl) textEl.innerText = slide.text;
  
  const counterSpanLocal = document.querySelector('.slide-counter');
  if (counterSpanLocal) counterSpanLocal.innerText = `${slideIdx+1} / ${chapter.images.length}`;
  
  const prevSlideBtn = document.getElementById('prevSlideBtn');
  const nextSlideBtn = document.getElementById('nextSlideBtn');
  if (prevSlideBtn) prevSlideBtn.disabled = (slideIdx === 0);
  if (nextSlideBtn) nextSlideBtn.disabled = (slideIdx === chapter.images.length-1);
  
  const cardInnerDiv = document.querySelector('.fold-card .card-inner');
  if (cardInnerDiv) setCardOrientation(cardInnerDiv, slideIdx);
}

async function transitionToSlide(newIndex, chapter) {
  if (isAnimating) return;
  if (newIndex < 0 || newIndex >= chapter.images.length) return;
  const card = document.querySelector('.fold-card');
  if (!card) return;
  isAnimating = true;
  card.classList.add('folding-active');
  await new Promise(r => setTimeout(r, 280));
  activeSlideIdx = newIndex;
  updateCardContent(chapter, activeSlideIdx);
  await new Promise(r => requestAnimationFrame(r));
  card.classList.remove('folding-active');
  setTimeout(() => { isAnimating = false; }, 50);
}

function setupSlideNavigation(chapter) {
  const prevSlideBtn = document.getElementById('prevSlideBtn');
  const nextSlideBtn = document.getElementById('nextSlideBtn');
  if (prevSlideBtn) {
    const newPrev = prevSlideBtn.cloneNode(true);
    prevSlideBtn.parentNode.replaceChild(newPrev, prevSlideBtn);
    newPrev.addEventListener('click', () => {
      if (activeSlideIdx > 0 && !isAnimating) transitionToSlide(activeSlideIdx-1, chapter);
    });
  }
  if (nextSlideBtn) {
    const newNext = nextSlideBtn.cloneNode(true);
    nextSlideBtn.parentNode.replaceChild(newNext, nextSlideBtn);
    newNext.addEventListener('click', () => {
      if (activeSlideIdx < chapter.images.length-1 && !isAnimating) transitionToSlide(activeSlideIdx+1, chapter);
    });
  }
}

function renderChapter(idx) {
  const ch = chapters[idx];
  activeSlideIdx = 0;
  const imagesCount = ch.images.length;
  const initialOrientationClass = (0 % 2 === 0) ? 'image-left' : 'image-right';
  
  const cardsHtml = `
    <div class="stage-header">
      <h2>${ch.title}</h2>
      <div class="stage-date">${ch.date}</div>
    </div>
    <div class="single-card-wrapper">
      <div class="fold-card">
        <div class="card-inner ${initialOrientationClass}">
          <div class="card-image">
            <img id="foldCardImage" src="${ch.images[0].src}" alt="${ch.images[0].caption}" loading="lazy">
          </div>
          <div class="card-caption">
            <h3 id="foldCardCaption">${ch.images[0].caption}</h3>
            <p id="foldCardText">${ch.images[0].text}</p>
          </div>
        </div>
      </div>
      <div class="slide-controls">
        <button id="prevSlideBtn" class="slide-btn" ${imagesCount===1 ? 'disabled' : ''}>
          <i class="fas fa-chevron-left"></i> previous
        </button>
        <span class="slide-counter">1 / ${imagesCount}</span>
        <button id="nextSlideBtn" class="slide-btn" ${imagesCount===1 ? 'disabled' : ''}>
          next <i class="fas fa-chevron-right"></i>
        </button>
      </div>
    </div>
    <div class="additional-content"><p>${ch.extra}</p></div>
    <div class="key-dates">🔑 ${ch.keyDates}</div>
    <div id="bottomSentinel" style="height: 12px;"></div>
  `;
  
  stageContent.innerHTML = cardsHtml;
  setupSlideNavigation(ch);
  counterSpan.innerText = `chapter ${idx+1} / ${chapters.length}`;
  prevBtn.disabled = (idx === 0);
  
  const isLast = idx === chapters.length-1;
  if (isLast) {
    nextBtn.innerHTML = 'finish journey <i class="fas fa-flag-checkered"></i>';
    nextBtn.disabled = false;
  } else {
    nextBtn.innerHTML = 'next chapter <i class="fas fa-arrow-right"></i>';
    nextBtn.disabled = !(unlocked.includes(idx) && bottomReached);
  }
  
  
  document.querySelectorAll('.timeline-card').forEach((card, i) => {
    card.classList.remove('active-stage');
    if (unlocked.includes(i)) card.classList.add('unlocked');
    if (i === idx) card.classList.add('active-stage');
  });
  
  filterTimeline();
  
 
  if (observer) observer.disconnect();
  if (!isLast) {
    const sentinel = document.getElementById('bottomSentinel');
    if (sentinel) {
      observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting && !bottomReached) {
          bottomReached = true;
          if (unlocked.includes(currentChapterIdx) && currentChapterIdx < chapters.length-1) {
            nextBtn.disabled = false;
          }
        }
      }, { threshold: 0.6 });
      observer.observe(sentinel);
    }
  } else {
    observer = null;
  }
}

function unlockNext() {
  const nxt = currentChapterIdx+1;
  if (nxt < chapters.length && !unlocked.includes(nxt)) {
    unlocked.push(nxt);
    const cards = document.querySelectorAll('.timeline-card');
    if (cards[nxt]) cards[nxt].classList.add('unlocked');
  }
}

function goToChapter(idx) {
  if (!unlocked.includes(idx)) return;
  currentChapterIdx = idx;
  bottomReached = false;
  renderChapter(currentChapterIdx);
  document.querySelector('.stage-viewer').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function nextChapter() {
  const isLast = currentChapterIdx === chapters.length-1;
  if (isLast && !journeyCompleted) {
    journeyCompleted = true;
    journeyContainer.style.display = 'none';
    timelineSection.style.display = 'none';
    document.querySelector('.navbar').style.display = 'none';
    completionDiv.style.display = 'block';
    quizDiv.style.display = 'none';
    window.scrollTo(0,0);
  } else if (!isLast && bottomReached && unlocked.includes(currentChapterIdx)) {
    unlockNext();
    currentChapterIdx++;
    bottomReached = false;
    renderChapter(currentChapterIdx);
    document.querySelector('.stage-viewer').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function prevChapter() {
  if (currentChapterIdx > 0) {
    currentChapterIdx--;
    bottomReached = true;
    renderChapter(currentChapterIdx);
    if (currentChapterIdx < chapters.length-1 && unlocked.includes(currentChapterIdx)) {
      nextBtn.disabled = false;
    }
    document.querySelector('.stage-viewer').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function buildTimeline() {
  timelineDiv.innerHTML = '';
  chapters.forEach((ch, idx) => {
    const card = document.createElement('div');
    card.className = 'timeline-card';
    if (unlocked.includes(idx)) card.classList.add('unlocked');
    
    let year = ch.date.split('·')[0].trim();
    if (ch.id === 'birth') year = '1861';
    else if (ch.id === 'trial') year = '1896';
    else if (ch.id === 'higheredu') year = '1872–1885';
    
    card.innerHTML = `<div class="timeline-year">${year}</div><div class="timeline-event">${ch.title.split(' ')[0]}</div>`;
    card.addEventListener('click', () => goToChapter(idx));
    timelineDiv.appendChild(card);
  });
  filterTimeline();
}

function resetJourney() {
  if (observer) observer.disconnect();
  currentChapterIdx = 0;
  unlocked = [0];
  bottomReached = false;
  journeyCompleted = false;
  activeSlideIdx = 0;
  journeyContainer.style.display = 'block';
  timelineSection.style.display = 'block';
  document.querySelector('.navbar').style.display = 'block';
  completionDiv.style.display = 'none';
  quizDiv.style.display = 'none';
  buildTimeline();
  renderChapter(0);
  prevBtn.disabled = true;
  nextBtn.disabled = true;
  window.scrollTo(0,0);
}

function goHome() {
  const landing = document.getElementById('landingPage');
  const mainApp = document.getElementById('mainApp');
  const navbar = document.getElementById('navbarMain');
  landing.classList.remove('hide-landing');
  landing.style.display = 'flex';
  mainApp.classList.remove('visible');
  navbar.classList.remove('visible-nav');
  if (observer) observer.disconnect();
  resetJourney();
}

function filterTimeline() {
  const term = searchInput.value.trim().toLowerCase();
  const cards = document.querySelectorAll('.timeline-card');
  if (term === "") {
    cards.forEach(c => c.classList.remove('search-hidden'));
    clearSearchBtn.style.display = 'none';
    return;
  }
  clearSearchBtn.style.display = 'flex';
  cards.forEach((card, i) => {
    const ch = chapters[i];
    const text = ch.title + " " + ch.date + " " + ch.keyDates;
    if (text.toLowerCase().includes(term)) {
      card.classList.remove('search-hidden');
    } else {
      card.classList.add('search-hidden');
    }
  });
}


// ======================= UPDATED QUIZ BASED ON INTERACTIVE PAGE CONTENT =======================
const quizData = [
  { q: "What was José Rizal's complete full name?", 
    opts: ["José Rizal Mercado", "José Protacio Rizal Mercado y Alonso Realonda", "José Protacio Rizal", "José Mercado Rizal"], 
    correct: 1 },
  { q: "Who was Rizal's first teacher and told him the Story of the Moth?", 
    opts: ["Paciano Rizal", "Teodora Alonso", "Fr. Jose Bech", "Justiniano Aquino Cruz"], 
    correct: 1 },
  { q: "What was the name of Rizal's pony and his big black dog during childhood?", 
    opts: ["Alipato and Usman", "Jordi and Bruno", "Makiling and Diwata", "Sampiro and Bantay"], 
    correct: 0 },
  { q: "Why did Rizal shift to Medicine at the University of Santo Tomas?", 
    opts: ["Family pressure", "To cure his mother's failing eyesight", "To become a surveyor", "To join the Propaganda Movement"], 
    correct: 1 },
  { q: "Which poem won first prize at the Liceo Artistico-Literario de Manila in 1879?", 
    opts: ["Mi Primera Inspiración", "A La Juventud Filipina", "El Consejo de los Dioses", "Junto al Pasig"], 
    correct: 1 },
  { q: "What was the name of the allegorical play Rizal submitted in 1880 that defeated Spanish writers and won a gold ring with Cervantes' bust?", 
    opts: ["Noli Me Tangere", "El Consejo de los Dioses", "A Filipinas", "Al M.R.P. Pablo Ramon"], 
    correct: 1 },
  { q: "Who financed the printing of Noli Me Tangere in Berlin (1887)?", 
    opts: ["Ferdinand Blumentritt", "Maximo Viola", "Marcelo H. del Pilar", "Valentin Ventura"], 
    correct: 1 },
  { q: "To whom did Rizal dedicate his second novel, El Filibusterismo?", 
    opts: ["His mother Teodora", "The Filipino youth", "The three martyred priests Gomburza", "Andrés Bonifacio"], 
    correct: 2 },
  { q: "What did Rizal build for the community during his exile in Dapitan (1892-1896)?", 
    opts: ["A church", "A school and a water system", "A hospital", "A library"], 
    correct: 1 },
  { q: "When did Rizal marry Josephine Bracken, and when was he executed?", 
    opts: ["December 29, 1896 / December 30, 1896", "December 30, 1896 at 6:30 AM / same day at 7:03 AM", "December 31, 1896 / January 1, 1897", "December 25, 1896 / December 26, 1896"], 
    correct: 1 },
  { q: "What was the title of Rizal's farewell poem hidden in an alcohol burner?", 
    opts: ["Mi Último Adiós", "A La Juventud Filipina", "El Filibusterismo", "Sa Aking Mga Kabata"], 
    correct: 0 },
  { q: "Who founded the Katipunan and was inspired by Rizal's novels?", 
    opts: ["Emilio Aguinaldo", "Andrés Bonifacio", "Marcelo H. del Pilar", "Graciano Lopez Jaena"], 
    correct: 1 }
];

function buildQuizUI() {
  const container = document.getElementById('quizQuestions');
  container.innerHTML = '';
  quizData.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = 'quiz-question';
    div.innerHTML = `<p><strong>${i+1}. ${item.q}</strong></p>`;
    item.opts.forEach((opt, idx) => {
      div.innerHTML += `<label class="quiz-option"><input type="radio" name="q${i}" value="${idx}"> ${opt}</label>`;
    });
    container.appendChild(div);
  });
}

function resetQuiz() {
  document.querySelectorAll('#quizQuestions input').forEach(r => r.checked = false);
  document.getElementById('quizResult').innerHTML = '';
  document.getElementById('tryAgainQuizBtn').style.display = 'none';
}


document.addEventListener('DOMContentLoaded', () => {
  buildQuizUI();
  
  document.getElementById('startJourneyBtn').addEventListener('click', () => {
    document.getElementById('landingPage').classList.add('hide-landing');
    document.getElementById('mainApp').classList.add('visible');
    document.getElementById('navbarMain').classList.add('visible-nav');
    setTimeout(() => document.getElementById('landingPage').style.display = 'none', 800);
    resetJourney();
  });
  
  document.getElementById('goToQuizBtn').addEventListener('click', () => {
    completionDiv.style.display = 'none';
    quizDiv.style.display = 'block';
    resetQuiz();
    window.scrollTo(0,0);
  });
  
  // Home button on the completion page
  const completionHomeBtn = document.getElementById('completionHomeBtn');
  if (completionHomeBtn) {
    completionHomeBtn.addEventListener('click', goHome);
  }
  
  document.getElementById('submitQuizBtn').addEventListener('click', () => {
    let score = 0;
    quizData.forEach((_, i) => {
      const selected = document.querySelector(`input[name="q${i}"]:checked`);
      if (selected && parseInt(selected.value) === quizData[i].correct) score++;
    });
    const resultDiv = document.getElementById('quizResult');
    if (score === quizData.length) {
      resultDiv.innerHTML = `<span class="badge">🏆 MASTER RIZALISTA! Perfect score.</span>`;
      canvasConfetti({ particleCount: 150, spread: 80, origin: { y: 0.6 }, colors: ['#e2b87a', '#f3e0be'] });
    } else if (score >= 9) {
      resultDiv.innerHTML = `<span class="badge">📖 Rizal Scholar</span> Score: ${score}/${quizData.length}. Excellent!`;
    } else {
      resultDiv.innerHTML = `Score: ${score}/${quizData.length}. Review the chapters to learn more about our national hero.`;
    }
    document.getElementById('tryAgainQuizBtn').style.display = 'inline-block';
  });
  
  document.getElementById('tryAgainQuizBtn').addEventListener('click', resetQuiz);
  document.getElementById('quizHomeBtn').addEventListener('click', goHome);
  
  prevBtn.addEventListener('click', prevChapter);
  nextBtn.addEventListener('click', nextChapter);
  homeNav.addEventListener('click', goHome);
  
  searchInput.addEventListener('input', filterTimeline);
  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    filterTimeline();
  });
  
  
  const scroller = document.getElementById('timelineScroll');
  let isDown = false, startX, scrollLeft;
  scroller.addEventListener('mousedown', (e) => {
    isDown = true;
    startX = e.pageX - scroller.offsetLeft;
    scrollLeft = scroller.scrollLeft;
  });
  scroller.addEventListener('mouseleave', () => isDown = false);
  scroller.addEventListener('mouseup', () => isDown = false);
  scroller.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const walk = (e.pageX - scroller.offsetLeft - startX) * 1.2;
    scroller.scrollLeft = scrollLeft - walk;
  });
});