/* Roulettes · la charte des riders, un seul texte pour le site (lecture) et Mon espace (signature).
   Changer VERSION oblige toutes les familles à signer à nouveau. */
(function(){
  var C=window.RLCharte={
    version:'2027-01',
    label:'Édition janvier 2027',
    phone:'07 68 77 48 19',
    // the 16h30 groups: the coach picks the riders up at school
    school:['AlleyOop','Caballerial'],
    // the latest signature of the current version for a family, among its inscriptionFiles
    of:function(files,famId){return(files||[]).filter(function(x){return x.kind==='charte'&&x.version===C.version&&(!famId||x.familyId===famId)})
      .sort(function(a,b){return String(a.at||a.date||'')<String(b.at||b.date||'')?1:-1})[0]||null}
  };
  var tel='<a href="tel:+33768774819">'+C.phone+'</a>';
  C.html=
  '<p class="charte-intro">Hello les parents ! 👋 Pour que chaque session soit fun, fluide et surtout 100 % safe, voici la charte que chaque famille signe avant de rouler. Elle est courte, promis, et elle protège tout le monde : votre enfant, le groupe et Laurène, notre prof.</p>'+
  '<h3>1. 🤘 L’esprit du club</h3><ul>'+
    '<li><b>Féministe</b> : une coach femme, des modèles féminins. Oser, tomber, se relever, ensemble.</li>'+
    '<li><b>Inclusif</b> : ouvert à toutes et tous, quel que soit l’âge ou le niveau. Personne n’est trop « nul·le » pour commencer.</li>'+
    '<li><b>Accessible</b> : des tarifs selon le quotient familial.</li>'+
    '<li><b>Ancré dans le 19e</b> : né dans le quartier, par et pour ses habitant·e·s.</li>'+
    '<li><b>Bienveillant</b> : on respecte Laurène, les autres riders, les passant·e·s et le matériel. On écoute les consignes, on attend son tour, on encourage les autres. Aucun comportement violent, discriminant ou moqueur : tout le monde tombe, tout le monde apprend.</li></ul>'+
  '<h3>2. ⏰ Les créneaux</h3><ul>'+
    '<li><b>Lundi</b> : 16h30–17h30 (AlleyOop) et 18h00–19h00 (Benihana).</li>'+
    '<li><b>Mardi</b> : 16h30–17h30 (Caballerial) et 18h00–19h00 (Disaster).</li>'+
    '<li>6 riders maximum par groupe, 35 semaines dans l’année, hors vacances scolaires.</li>'+
    '<li><b>Cours de 16h30</b> : Laurène récupère les riders à la sortie de l’école. Le trajet jusqu’au spot, le goûter (à prévoir dans le sac) et la mise des protections font partie de la séance.</li>'+
    '<li><b>Cours de 18h</b> : début et fin sur le spot. Les cours commencent et finissent à l’heure pour que chacun·e profite de toute la séance : échauffement, jeu, technique, figures, bilan et retour au calme.</li></ul>'+
  '<h3>3. 👋 Arrivée, sortie et responsabilités</h3><ul>'+
    '<li>Le club encadre votre enfant <b>pendant le cours</b> : de l’heure de début à l’heure de fin, et pour le cours de 16h30 dès sa prise en charge à l’école. Avant et après, votre enfant est sous la responsabilité de ses parents.</li>'+
    '<li><b>À l’arrivée (18h)</b> : on arrive à l’heure, protections mises, et l’adulte reste jusqu’à ce que Laurène ait accueilli l’enfant. Un rider en retard n’est pas attendu : il rejoint le groupe là où il en est.</li>'+
    '<li><b>À la sortie</b> : merci d’être là à l’heure pile, Laurène enchaîne souvent avec le groupe suivant. Votre enfant repart seulement avec une personne autorisée (jusqu’à 3, déclarées dans Mon espace), ou seul s’il en a l’autorisation écrite. Si Laurène ne connaît pas la personne, elle peut lui demander une pièce d’identité.</li>'+
    '<li><b>En cas de retard</b> : Laurène reste avec votre enfant et vous appelle. Au-delà de 10 minutes, une participation de 5 € est demandée, à régler au cours suivant.</li>'+
    '<li><b>Entre deux cours</b> : accueil possible de 17h30 à 18h, sur demande au moins la veille, pour 10 €.</li></ul>'+
  '<h3>4. 📩 On prévient au moins 3 h avant</h3><ul>'+
    '<li>Absence, retard, autre personne qui vient chercher l’enfant, changement d’organisation : un message privé WhatsApp à Laurène au '+tel+', <b>au moins 3 heures avant le cours</b>. Pour le cours de 16h30, c’est ce qui lui évite d’attendre votre enfant devant l’école.</li></ul>'+
  '<h3>5. ⛑️ Matériel et sécurité</h3><ul>'+
    '<li>Chaque rider vient avec <b>son skateboard</b> (plateau de type street, en bon état) et <b>ses protections, adaptées à sa taille</b> : <b>casque</b> attaché, <b>genouillères</b>, <b>coudières</b> et <b>protège-poignets</b>. Il n’y a pas de prêt de matériel.</li>'+
    '<li>S’il manque un élément, votre enfant ne roule pas ce jour-là : il reste avec le groupe et participe autrement. C’est la règle pour tout le monde, pour sa sécurité.</li>'+
    '<li>Les protections sont mises avant d’arriver, sous le contrôle de l’adulte qui accompagne (pour le 16h30, elles sont dans le sac et on les met ensemble). On apporte le matériel à chaque cours, quelle que soit la météo, sauf message contraire sur le groupe WhatsApp.</li>'+
    '<li>Cheveux attachés, chaussures fermées, vêtements confortables.</li></ul>'+
  '<h3>6. 🌧️ Météo, absences et annulations</h3><ul>'+
    '<li><b>Météo</b> : si on ne peut pas rouler en sécurité, le cours est maintenu avec une autre activité autour du skate, dans un lieu proche. Tout changement de lieu ou d’horaire est annoncé sur le groupe WhatsApp et ne vaut que pour ce créneau.</li>'+
    '<li><b>Absence de votre enfant</b> : le cours n’est ni remboursé ni reporté. Pour une longue absence pour raison médicale, parlez-nous-en : on regarde ensemble.</li>'+
    '<li><b>Absence de la prof</b> : le cours est rattrapé. Si ce n’est pas possible, le club vous propose une solution (avoir ou remboursement du cours).</li></ul>'+
  '<h3>7. 🩹 Santé et urgences</h3><ul>'+
    '<li>Vous remplissez en ligne la fiche santé et la personne à prévenir de votre enfant, et vous les tenez à jour dans Mon espace.</li>'+
    '<li>En cas d’urgence, Laurène appelle les secours (15 ou 112), puis vous prévient tout de suite.</li></ul>'+
  '<h3>8. 📸 Photos et vidéos</h3><ul>'+
    '<li>Des photos et vidéos peuvent être prises pendant les cours, seulement selon votre choix (groupe WhatsApp des familles, et/ou site et réseaux du club). Vous pouvez changer d’avis à tout moment dans Mon espace.</li></ul>'+
  '<h3>9. 👀 Les parents pendant le cours</h3><ul>'+
    '<li>Idéalement, les parents ne restent pas pendant le cours, pour que les riders se concentrent. Si vous restez, on vous demande de vous placer en retrait.</li></ul>'+
  '<h3>10. 💬 Pour nous joindre</h3><ul>'+
    '<li><b>Groupe WhatsApp</b> : infos générales et pratiques, en temps réel.</li>'+
    '<li><b>Message privé à Laurène</b> au '+tel+' : tout ce qui concerne seulement votre enfant (absence, retard, question).</li>'+
    '<li><b>En direct</b>, quelques minutes avant ou après le cours.</li></ul>'+
  '<h3>11. 💸 Les paiements</h3><ul>'+
    '<li>Tarif annuel selon le quotient familial : 390 € (T1 à T4), 450 € (T5 à T7), 490 € (T8 à T10), plus 20 € d’adhésion à l’association.</li>'+
    '<li>Réglé selon la formule choisie à l’inscription (virement, chèque, espèces ou Pass’Sport). Arrivée en cours d’année : prix au prorata des semaines restantes. Vous suivez tout dans Mon espace.</li></ul>'+
  '<h3>12. 🛡️ L’assurance</h3><ul>'+
    '<li>Tous les adhérent·es sont assuré·es par le club pendant les cours, y compris pour leurs blessures en cas de chute. Le club est aussi assuré en responsabilité civile.</li>'+
    '<li>Le détail des garanties est disponible sur simple demande, et chaque famille peut, si elle le souhaite, souscrire des garanties complémentaires.</li></ul>'+
  '<h3>13. 🔒 Vos données</h3><ul>'+
    '<li>Les informations de la fiche (santé, contacts, personnes autorisées) servent uniquement à la sécurité de votre enfant pendant les cours. Seuls Laurène et le bureau du club y ont accès, elles ne sont jamais partagées, et les informations de santé sont effacées à la fin de la saison.</li>'+
    '<li>Vous pouvez les consulter et les corriger à tout moment dans Mon espace, ou nous écrire à <a href="mailto:contact@roulettes.club">contact@roulettes.club</a>.</li></ul>'+
  '<p class="charte-outro">Merci à toutes et tous, et bonne ride ! 🔥🤘</p>';
})();
