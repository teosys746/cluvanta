# CLUVANTA — Kit de départ avec générateur de séances

## Ce qui fonctionne déjà
- Formulaire de besoins : sport, profil, niveau, durée, objectif, contexte, matériel, groupe, contraintes et axe de travail.
- Affichage structuré d'une séance.
- Mode démonstration local si le moteur IA n'est pas encore configuré.
- Fonction Netlify sécurisée côté serveur pour appeler Gemini sans exposer la clé dans le navigateur (modèle Gemini 3.8 Flash).
- Impression / export PDF via le navigateur.

## Activer la vraie génération IA
1. Crée un compte / projet Google AI Studio et récupère une clé API Gemini.
2. Déploie ce dossier sur Netlify.
3. Dans Netlify : Site configuration → Environment variables → ajoute `GEMINI_API_KEY` avec ta clé.
4. Redéploie le site via un déploiement qui prend en charge les Netlify Functions (déploiement Git ou Netlify CLI ; un simple dépôt de fichiers statiques peut ne pas publier la fonction).
5. Teste plusieurs sports, niveaux et contraintes.

Ne mets jamais la clé Gemini dans `index.html`, dans un message public ou dans GitHub.

## Tests à faire après déploiement
- Gymnastique, niveau débutant, 45 min, sans matériel.
- Football, groupe de 12 adolescents, 60 min, endurance.
- Fitness, niveau avancé, 30 min, haltères.
- Séance sans saut / espace réduit.
- Vérifier que les contraintes remontent bien dans les adaptations.
- Vérifier l'affichage sur téléphone et l'impression PDF.

## Paiement
Le lien PayPal n'est pas encore intégré. Quand tu m'enverras ton lien public PayPal.Me ou PayPal de paiement, il pourra être ajouté au bouton d'achat. Pour l'instant, aucun paiement n'est collecté et aucune commande n'est confirmée automatiquement.

## Important
Le générateur donne une proposition, pas une prescription médicale. Un coach doit vérifier et adapter la séance. Avant mise en vente : mentions légales, CGV, politique de confidentialité, prix et conditions de vente à compléter. CLUVANTA reste un nom de travail à vérifier.
