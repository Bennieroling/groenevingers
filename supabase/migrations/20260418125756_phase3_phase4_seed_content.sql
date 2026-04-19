insert into public.seed_guides (
  seed_type_id,
  locale,
  overview,
  watering,
  light,
  temperature,
  sowing,
  germination,
  transplanting,
  mistakes,
  troubleshooting
)
select
  seed_types.id,
  payload.locale,
  payload.overview,
  payload.watering,
  payload.light,
  payload.temperature,
  payload.sowing,
  payload.germination,
  payload.transplanting,
  payload.mistakes,
  payload.troubleshooting
from (
  values
    (
      'aloe',
      'en',
      'Aloe from seed moves slowly but rewards patience. Give it stable warmth, bright light, and a gritty seed-starting mix that never stays soggy for long.',
      'Mist lightly when the surface begins to dry. The goal is even moisture during germination, not wet soil. Once seedlings emerge, begin extending the dry-down slightly between waterings.',
      'Bright indirect light at sowing, then stronger light as soon as seedlings appear. Aloe stretches quickly in dim rooms, so move it near a bright window or under a grow light early.',
      'Aim for 21-26 C with steady warmth under the tray. Cool nights slow germination and increase the chance of stalled or uneven emergence.',
      'Scatter seed on the surface of a fine succulent mix and press gently. Cover only with a dusting of vermiculite or fine sand. Humidity is helpful, but airtight stagnation is not.',
      'Expect sprouts in roughly 14-28 days. Some trays emerge unevenly, so resist the urge to discard them too early if warmth and light are correct.',
      'Transplant once seedlings have several true leaves and feel anchored in the mix. Move them carefully into a gritty succulent blend and reduce humidity after the move.',
      'The two early mistakes are overwatering and low light. Heavy mixes, sealed lids left on too long, or constantly wet trays often lead to algae, collapse, or weak growth.',
      'If growth stalls, first check light intensity and drying rhythm. Mold usually means stale air and excess moisture. Pale or stretched seedlings need stronger light and less humidity.'
    ),
    (
      'aloe',
      'es',
      'El aloe desde semilla avanza despacio, pero responde muy bien a la paciencia. Necesita calor estable, mucha luz y un sustrato drenante que no permanezca empapado.',
      'Pulveriza ligeramente cuando la superficie empiece a secarse. Durante la germinacion conviene mantener humedad uniforme, no sustrato encharcado. Cuando salgan las plantulas, alarga un poco el tiempo entre riegos.',
      'Luz intensa indirecta al sembrar y mas fuerza en cuanto aparezcan las plantulas. El aloe se espiga rapido en interiores oscuros, asi que conviene acercarlo pronto a una ventana luminosa o a una lampara.',
      'Busca 21-26 C con calor constante bajo la bandeja. Las noches frias frenan la germinacion y aumentan la irregularidad entre semillas.',
      'Distribuye las semillas sobre un sustrato fino para suculentas y presionalas suavemente. Cubre solo con una capa muy ligera de vermiculita o arena fina. La humedad ayuda, pero el aire estancado no.',
      'Lo habitual es ver brotes en 14-28 dias. Algunas bandejas salen desparejas, asi que no las descartes demasiado pronto si la temperatura y la luz son correctas.',
      'Trasplanta cuando tengan varias hojas verdaderas y ya se sientan bien sujetas. Pasa con cuidado a una mezcla drenante para suculentas y reduce la humedad ambiental despues del cambio.',
      'Los dos errores iniciales mas comunes son el exceso de agua y la falta de luz. Las mezclas pesadas, las tapas cerradas demasiado tiempo o el sustrato siempre mojado suelen causar algas, colapso o debilidad.',
      'Si el crecimiento se frena, revisa primero la intensidad de luz y el ritmo de secado. El moho suele indicar aire inmovil y exceso de humedad. Las plantulas palidas o estiradas necesitan mas luz y menos encierro.'
    ),
    (
      'french-lavender',
      'en',
      'French lavender prefers an airy, bright setup from the beginning. It germinates best when you avoid crowding, heavy soil, and the instinct to keep it too wet.',
      'Keep the surface lightly moist, never saturated. Lavender seed dislikes dense, cold wet soil. Water from below or mist lightly so the tray stays fresh rather than soggy.',
      'Use bright light from day one. After germination, strong light and airflow are what keep seedlings compact and silver-green instead of soft and weak.',
      'A range around 18-24 C works well. Gentle warmth helps, but excessive humidity with warmth can encourage mold faster than it speeds germination.',
      'Sow on the surface or barely cover with fine vermiculite. A lean seed-starting mix with extra drainage works better than rich potting soil. Label clearly because lavender can be slow and uneven.',
      'Germination commonly takes 14-30 days. Some growers see better results after a short cool period before warmth, but steady conditions and patience are often enough for a small home grow.',
      'Transplant once seedlings are sturdy enough to handle and have true leaves. Move them into a slightly drier, grittier mix and avoid burying the crown too deeply.',
      'The common failures are keeping the tray too wet, using rich compact soil, or neglecting airflow. Lavender looks delicate, but it wants brightness and restraint more than pampering.',
      'If nothing appears, check whether the sowing depth was too heavy or the tray stayed cold and wet. Surface mold points to stagnant humidity. Weak stems usually mean the light is too soft.'
    ),
    (
      'french-lavender',
      'es',
      'La lavanda francesa prefiere desde el principio un entorno aireado y muy luminoso. Germina mejor cuando evitas el exceso de densidad, el sustrato pesado y la tentacion de regar demasiado.',
      'Mantén la superficie apenas humeda, nunca saturada. La lavanda no tolera bien un sustrato frio, compacto y mojado. Riega por abajo o pulveriza con suavidad para conservar frescura sin encharcar.',
      'Necesita mucha luz desde el primer dia. Despues de germinar, la combinacion de luz potente y aireacion mantiene las plantulas compactas y firmes.',
      'Funciona bien entre 18-24 C. Un calor suave ayuda, pero demasiada humedad junto al calor favorece el moho mas de lo que acelera la germinacion.',
      'Siembra en superficie o cubre apenas con una capa muy fina de vermiculita. Una mezcla ligera con drenaje adicional funciona mejor que un sustrato rico y pesado. Etiqueta bien porque puede salir lenta e irregular.',
      'La germinacion suele tardar 14-30 dias. A veces mejora tras un breve periodo fresco antes del calor, pero en casa suelen bastar condiciones estables y paciencia.',
      'Trasplanta cuando las plantulas sean manejables y ya tengan hojas verdaderas. Pasalas a una mezcla mas seca y mineral, evitando enterrar demasiado la corona.',
      'Los fallos mas habituales son mantener la bandeja demasiado humeda, usar sustrato rico y compacto o ignorar la ventilacion. La lavanda parece delicada, pero pide luz y moderacion.',
      'Si no nace nada, revisa si la profundidad de siembra fue excesiva o si la bandeja se mantuvo fria y mojada. El moho superficial indica humedad estancada. Los tallos debiles suelen apuntar a falta de luz.'
    ),
    (
      'carolina-reaper',
      'en',
      'Carolina Reaper demands a hotter start than most seeds in this app. Consistent bottom heat, bright light, and patience are the difference between a fast tray and a frustrating one.',
      'Keep the mix evenly moist, not dripping. Pepper seed often stalls when trays cycle between too dry and too wet, so aim for consistency and drainage rather than constant soaking.',
      'Once sprouts appear, move them immediately into very bright light. Reapers stretch quickly if warmth is high but light is soft, so the lamp or window has to keep up.',
      'Target 26-30 C during germination. This crop is the least forgiving of cool soil, and cold trays are one of the biggest reasons growers think seed is non-viable.',
      'Sow shallowly in a fine, moisture-retentive but airy mix. Cover lightly, label clearly, and use a humidity dome only while the tray still has good airflow and daily checks.',
      'Expect roughly 10-25 days, with outliers on both sides depending on heat stability. Warmth matters more here than for aloe or lavender, so do not judge the tray too early if temperatures have been uneven.',
      'Transplant once roots hold the plug together and seedlings have true leaves. Pot up carefully, maintain warmth, and avoid major setbacks from cold nights or overwatering after the move.',
      'The biggest mistakes are insufficient heat, inconsistent moisture, and letting seedlings stretch under weak light. Reapers need decisive environmental control, especially in the first weeks.',
      'If no seeds sprout, verify actual soil temperature rather than room temperature. Sour smells suggest excess moisture and poor airflow. Leggy seedlings need more light immediately, not more water.'
    ),
    (
      'carolina-reaper',
      'es',
      'Carolina Reaper exige un arranque mas caliente que la mayoria de semillas de esta app. El calor constante desde abajo, la luz intensa y la paciencia marcan la diferencia entre una bandeja rapida y una frustrante.',
      'Mantén la mezcla uniformemente humeda, no empapada. Las semillas de chile se bloquean con facilidad cuando el sustrato alterna entre demasiado seco y demasiado mojado, asi que conviene priorizar constancia y drenaje.',
      'En cuanto aparezcan los brotes, pasalos a una luz muy intensa. Reaper se espiga enseguida si tiene mucho calor y poca luz, asi que la lampara o la ventana deben estar a la altura.',
      'Apunta a 26-30 C durante la germinacion. Es el cultivo menos tolerante al sustrato frio, y las bandejas frias explican muchos casos en los que se cree que la semilla no sirve.',
      'Siembra poco profundo en una mezcla fina que retenga algo de humedad, pero con buena aireacion. Cubre ligeramente, etiqueta bien y usa tapa de humedad solo si sigues ventilando y revisando a diario.',
      'Lo normal es ver brotes entre 10 y 25 dias, con variaciones si el calor no ha sido estable. Aqui la temperatura pesa mas que en aloe o lavanda, asi que no descartes la bandeja demasiado pronto.',
      'Trasplanta cuando las raices mantengan unido el alveolo y ya existan hojas verdaderas. Cambia de maceta con cuidado, conserva el calor y evita golpes por frio o exceso de agua despues del trasplante.',
      'Los errores mas serios son el calor insuficiente, la humedad irregular y permitir que las plantulas se estiren con poca luz. Reaper pide un control ambiental claro, sobre todo al principio.',
      'Si no germina nada, revisa la temperatura real del sustrato y no solo la de la habitacion. Los olores agrios apuntan a exceso de agua y poca ventilacion. Las plantulas espigadas necesitan mas luz de inmediato, no mas riego.'
    )
) as payload(
  slug,
  locale,
  overview,
  watering,
  light,
  temperature,
  sowing,
  germination,
  transplanting,
  mistakes,
  troubleshooting
)
join public.seed_types on seed_types.slug = payload.slug
on conflict (seed_type_id, locale) do update
set
  overview = excluded.overview,
  watering = excluded.watering,
  light = excluded.light,
  temperature = excluded.temperature,
  sowing = excluded.sowing,
  germination = excluded.germination,
  transplanting = excluded.transplanting,
  mistakes = excluded.mistakes,
  troubleshooting = excluded.troubleshooting,
  updated_at = timezone('utc', now());

insert into public.seed_timeline_steps (
  seed_type_id,
  locale,
  day_start,
  day_end,
  title,
  description,
  checklist_items,
  sort_order
)
select
  seed_types.id,
  payload.locale,
  payload.day_start,
  payload.day_end,
  payload.title,
  payload.description,
  payload.checklist_items::jsonb,
  payload.sort_order
from (
  values
    ('aloe','en',0,0,'Sow and settle','Set up a shallow tray with fine succulent mix, label it, and press seed gently into the surface.','["Use a gritty seed-starting mix","Label the tray clearly","Mist lightly after sowing"]',1),
    ('aloe','en',1,7,'Warmth without saturation','Keep the tray warm and bright while maintaining light, even moisture. Avoid sealing in stagnant humidity for too long.','["Check surface moisture daily","Vent the dome or cover briefly","Keep temperatures steady"]',2),
    ('aloe','en',8,21,'Watch for tiny sprouts','Emergence can be uneven. As soon as seedlings appear, increase light and begin letting the top surface dry slightly between waterings.','["Move under stronger light","Reduce excess humidity","Avoid overwatering new sprouts"]',3),
    ('aloe','en',22,45,'Build sturdier growth','Focus on airflow, light, and gradual drying cycles so seedlings stay compact and do not collapse.','["Rotate tray for even light","Water only when needed","Check for algae or mold"]',4),
    ('aloe','en',46,90,'Prepare for transplant','When seedlings have multiple true leaves and a stable root system, transplant them into a grittier succulent mix.','["Check root hold before transplanting","Harden off from humidity","Pot into gritty mix"]',5),
    ('aloe','es',0,0,'Siembra y acomoda','Prepara una bandeja poco profunda con mezcla fina para suculentas, etiquetala y presiona la semilla suavemente sobre la superficie.','["Usa una mezcla drenante para siembra","Etiqueta la bandeja","Pulveriza ligeramente despues de sembrar"]',1),
    ('aloe','es',1,7,'Calor sin saturacion','Mantén la bandeja caliente y luminosa con humedad ligera y uniforme. No mantengas el ambiente estancado demasiado tiempo.','["Revisa la humedad superficial cada dia","Ventila la tapa brevemente","Conserva una temperatura estable"]',2),
    ('aloe','es',8,21,'Observa los primeros brotes','La salida puede ser desigual. En cuanto aparezcan plantulas, aumenta la luz y deja que la superficie se seque un poco entre riegos.','["Pasa a una luz mas potente","Reduce la humedad excesiva","Evita el exceso de agua en los brotes"]',3),
    ('aloe','es',22,45,'Consolida el crecimiento','Prioriza aireacion, luz y ciclos de secado graduales para que las plantulas se mantengan compactas y firmes.','["Gira la bandeja para igualar la luz","Riega solo cuando haga falta","Vigila algas o moho"]',4),
    ('aloe','es',46,90,'Prepara el trasplante','Cuando tengan varias hojas verdaderas y un sistema radicular estable, trasplantalas a una mezcla mas mineral para suculentas.','["Comprueba que la raiz sujete el cepellon","Acostumbra a menos humedad","Pasa a una mezcla drenante"]',5),

    ('french-lavender','en',0,0,'Light surface sowing','Sow very shallowly into an airy mix and avoid heavy covering. Lavender germination improves when air and light are not blocked.','["Use a lean, well-drained mix","Cover seed only lightly","Keep the tray labeled and bright"]',1),
    ('french-lavender','en',1,10,'Moist, bright, and airy','Maintain only slight surface moisture while giving the tray bright light and daily airflow.','["Mist sparingly","Vent humidity cover daily","Keep tray in bright light"]',2),
    ('french-lavender','en',11,24,'Wait out the uneven wave','Lavender can emerge in an irregular pattern. Hold steady conditions instead of increasing water or moving the tray constantly.','["Avoid overcorrecting moisture","Watch for the first true leaves","Remove cover once sprouts appear"]',3),
    ('french-lavender','en',25,45,'Strengthen stems early','Once seedlings are up, stronger light and airflow matter more than extra water. This is the window to prevent softness and stretching.','["Increase light intensity","Space seedlings if crowded","Water lightly from below"]',4),
    ('french-lavender','en',46,80,'Transplant into leaner mix','Move sturdy seedlings into a slightly drier, grittier mix and keep the crown high.','["Transplant only sturdy seedlings","Do not bury the crown","Ease off humidity after transplant"]',5),
    ('french-lavender','es',0,0,'Siembra superficial y ligera','Siembra muy poco profundo en una mezcla aireada y evita cubrir en exceso. La lavanda responde mejor cuando ni la luz ni el aire quedan bloqueados.','["Usa una mezcla ligera y drenante","Cubre la semilla solo un poco","Mantén la bandeja etiquetada y luminosa"]',1),
    ('french-lavender','es',1,10,'Humedad ligera, luz y aire','Mantén solo una ligera humedad superficial mientras das mucha luz y ventilacion diaria.','["Pulveriza con moderacion","Ventila la tapa cada dia","Mantén la bandeja muy luminosa"]',2),
    ('french-lavender','es',11,24,'Espera una salida irregular','La lavanda puede germinar de forma desigual. Conserva condiciones estables en vez de subir el riego o mover la bandeja constantemente.','["No sobrecorrijas la humedad","Observa la salida de hojas verdaderas","Retira la tapa al aparecer brotes"]',3),
    ('french-lavender','es',25,45,'Fortalece los tallos pronto','Cuando ya hayan germinado, la luz fuerte y la ventilacion importan mas que el agua extra. Este es el momento clave para evitar debilidad y estiramiento.','["Aumenta la intensidad de luz","Aclara plantulas si estan muy juntas","Riega suave por abajo"]',4),
    ('french-lavender','es',46,80,'Trasplanta a una mezcla mas mineral','Pasa las plantulas firmes a una mezcla algo mas seca y mineral, manteniendo alta la corona.','["Trasplanta solo plantulas firmes","No entierres la corona","Reduce la humedad tras el cambio"]',5),

    ('carolina-reaper','en',0,0,'Hot start setup','Prepare bottom heat, a labeled tray, and a moisture-retentive but airy mix before sowing shallowly.','["Pre-warm the tray","Use a heat mat if available","Cover seed lightly"]',1),
    ('carolina-reaper','en',1,7,'Protect heat and moisture','Keep the tray hot and evenly moist. Large swings in temperature or moisture are the fastest route to a stalled pepper tray.','["Check soil warmth, not just room temperature","Keep moisture even","Open the dome briefly each day"]',2),
    ('carolina-reaper','en',8,20,'Stay patient through germination','Many trays look inactive right before they move. Do not bury the tray in more water just because sprouts are slow.','["Hold steady heat","Do not oversoak the mix","Watch daily for first hooks"]',3),
    ('carolina-reaper','en',21,40,'Move fast on light','As soon as sprouts emerge, shift into strong light while maintaining warmth. This is the stage where weak light causes leggy peppers.','["Move under strong light immediately","Keep nights warm","Thin crowded cells if needed"]',4),
    ('carolina-reaper','en',41,75,'Pot up without setbacks','When true leaves and root hold are present, transplant carefully and avoid the cold, soggy setbacks that peppers hate.','["Transplant only rooted seedlings","Avoid cold drafts after potting up","Monitor for stretch or overwatering"]',5),
    ('carolina-reaper','es',0,0,'Prepara un arranque caliente','Prepara calor inferior, una bandeja etiquetada y una mezcla con retencion moderada de humedad pero buena aireacion antes de sembrar poco profundo.','["Calienta la bandeja antes de sembrar","Usa manta termica si tienes","Cubre la semilla ligeramente"]',1),
    ('carolina-reaper','es',1,7,'Protege calor y humedad','Mantén la bandeja caliente y uniformemente humeda. Los cambios bruscos de temperatura o riego son la via mas rapida para frenar un semillero de chile.','["Revisa la temperatura real del sustrato","Mantén humedad uniforme","Abre la tapa un momento cada dia"]',2),
    ('carolina-reaper','es',8,20,'Paciencia durante la germinacion','Muchas bandejas parecen inmoviles justo antes de activarse. No las entierres en mas agua solo porque el brote tarda.','["Sostén el calor constante","No empapes la mezcla","Observa a diario los primeros ganchos"]',3),
    ('carolina-reaper','es',21,40,'Actua rapido con la luz','En cuanto aparezcan brotes, pasalos a una luz fuerte manteniendo el calor. Aqui es donde la poca luz provoca plantulas espigadas.','["Mueve enseguida a luz potente","Mantén las noches templadas","Aclara alveolos muy cargados"]',4),
    ('carolina-reaper','es',41,75,'Trasplanta sin retrocesos','Cuando haya hojas verdaderas y las raices sujeten bien, trasplanta con cuidado y evita los retrocesos por frio o exceso de agua.','["Trasplanta solo plantulas bien enraizadas","Evita corrientes frias despues del cambio","Vigila espigamiento y exceso de riego"]',5)
) as payload(
  slug,
  locale,
  day_start,
  day_end,
  title,
  description,
  checklist_items,
  sort_order
)
join public.seed_types on seed_types.slug = payload.slug
on conflict (seed_type_id, locale, sort_order) do update
set
  day_start = excluded.day_start,
  day_end = excluded.day_end,
  title = excluded.title,
  description = excluded.description,
  checklist_items = excluded.checklist_items,
  updated_at = timezone('utc', now());
