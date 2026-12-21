DD PROPERTIES – Merged Website Package
=====================================

ఈ ప్యాకేజీలో:
- index.html: DD PROPERTIES English + Telugu public website
- style.css: Navy Blue + Gold responsive design
- script.js: language toggle, mobile navigation, WhatsApp enquiry
- admin.html: Supabase email/password login + basic property draft management
- supabase-setup.sql: Database tables and Row Level Security policies

పాత Website నుంచి కొనసాగించిన అంశాలు:
- 12-Point Plot Safety Check content
- Checklist PDF download link (checklist.pdf)
- Buyer type and optional budget fields
- WhatsApp number 9492637641
- FAQ, buyer guidance and enquiry flow

ముఖ్యమైన PDF:
మీ పాత Repositoryలోని checklist.pdf ఫైలును ఈ కొత్త ఫోల్డర్‌లోకి కూడా కాపీ చేయండి. ఆ ఫైల్ లేకపోతే PDF Download లింక్ పనిచేయదు.

GitHub Pages Upload:
1. ముందుగా ప్రస్తుత github-pages branchను ZIPగా backup చేయండి.
2. ఈ ఫోల్డర్‌లోని index.html, style.css, script.js, admin.html, supabase-setup.sql, README-TE.txt మరియు checklist.pdf (పాత repository నుంచి copy చేయాలి) ను Pages publishing branchలో root folderకి upload చేయండి.
3. index.html existing fileను replace చేసిన తర్వాత deployment పూర్తయ్యే వరకు వేచి ఉండండి.

Supabase:
1. Supabase SQL Editorలో supabase-setup.sql run చేయండి.
2. Authentication > Usersలో admin userను సృష్టించండి.
3. admin.htmlలో Project URL మరియు publishable/anon key manually ఇవ్వాలి.
4. service_role / secret keyను browser code లేదా GitHubలో ఎప్పుడూ ఉంచకండి.
5. Public property list rendering ఇంకా connect చేయలేదు; admin dashboardలో create/list/delete drafts మాత్రమే ఉన్నాయి.
6. Enquiry form ప్రస్తుతం WhatsAppకి message తయారు చేస్తుంది; Supabase enquiries tableలో save చేయదు. Database lead capture కోసం Edge Function లేదా spam-protected policy అవసరం.

భద్రత / నిజాయితీ:
- ఇది ప్రారంభ merged frontend. Production-ready secure CRM కాదు.
- GitHub Pages static hosting కాబట్టి server-side secrets ఉంచలేరు.
- Approval status, price, plot dimensions, live availability publish చేసే ముందు నిజమైన పత్రాలతో verify చేయండి.
- పాత వెబ్‌సైట్‌లో చూపిన 12 years experience, DTCP approval claimsలను కొత్త homepageలో verified claimsగా మళ్లీ ఉంచలేదు.
