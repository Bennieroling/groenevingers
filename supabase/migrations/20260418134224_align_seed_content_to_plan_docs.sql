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
      'Aloe is the easiest of the three plans. Use small containers with drainage, light cactus-style soil, and a bright warm place from the start.',
      'Keep the soil slightly damp, never soaked. If it feels very dry, add a little water. If it stays wet, stop watering and let it dry back slightly.',
      'After germination, give it lots of light. Weak or stretched seedlings usually mean the light is too far away or too soft.',
      'Keep the setup warm and bright at around 20-25 C in the early stage.',
      'Use about 5 seeds in a small container with 2-4 drainage holes. Cover lightly and keep the tray covered at first with foil or film that has small holes.',
      'Expect early aloe work in stages: Day 1-7 keep slightly moist with cover on, Day 7-21 open the cover a little after sprouts, Day 21-40 remove the cover and increase light.',
      'After 1-2 months, keep the 2-3 strongest seedlings and transplant them.',
      'The most common mistakes are too much water, too little light, and keeping the cover closed too long once seedlings are up.',
      'If nothing grows, check warmth and moisture. If mold appears, open the cover more and water less. Yellow leaves usually mean too much water. Bad smell points to poor drainage or rot.'
    ),
    (
      'aloe',
      'es',
      'El aloe es el cultivo mas facil de los tres. Usa recipientes pequenos con drenaje, sustrato ligero tipo cactus y un lugar luminoso y calido desde el principio.',
      'Mantén la tierra ligeramente humeda, nunca empapada. Si esta muy seca, anade un poco de agua. Si sigue muy mojada, deja de regar y deja que se seque un poco.',
      'Despues de germinar necesita mucha luz. Las plantulas debiles o estiradas suelen indicar que la luz es insuficiente o esta demasiado lejos.',
      'Mantén el conjunto luminoso y calido, alrededor de 20-25 C en la etapa inicial.',
      'Usa unas 5 semillas en un recipiente pequeno con 2-4 agujeros de drenaje. Cubre ligeramente y manten la bandeja tapada al principio con film o foil con pequenos agujeros.',
      'El aloe avanza por etapas: Dia 1-7 mantener ligeramente humedo con la cubierta puesta, Dia 7-21 abrir un poco la cubierta tras los brotes, Dia 21-40 quitar la cubierta y aumentar la luz.',
      'Despues de 1-2 meses, deja las 2-3 plantulas mas fuertes y trasplantalas.',
      'Los errores mas comunes son demasiada agua, poca luz y dejar la cubierta cerrada demasiado tiempo despues de brotar.',
      'Si no sale nada, revisa calor y humedad. Si aparece moho, abre mas la cubierta y riega menos. Las hojas amarillas suelen indicar demasiada agua. El mal olor apunta a falta de drenaje o pudricion.'
    ),
    (
      'french-lavender',
      'en',
      'French lavender is slower and more delicate than aloe. It wants light, airflow, and restraint more than heavy watering.',
      'Keep it moist but not wet. If it is too wet, stop watering. If mold appears, reduce water and increase airflow.',
      'Give it lots of light, especially after germination. Long weak seedlings are a direct signal that the plant needs more light.',
      'A bright warm area around 20-25 C is a good starting point, but airflow matters as much as warmth.',
      'Sow the seeds on the surface in light soil. Use around 5 seeds in a small container with drainage.',
      'Lavender follows a slower rhythm: Day 1-10 moist but not wet with seeds on the surface, Day 10-30 slow germination with more ventilation, Day 30-60 remove the cover and give lots of light.',
      'After about 8 weeks, move it outside into sun once conditions are suitable.',
      'The biggest mistakes are overwatering, poor airflow, and not giving enough light after sprouting.',
      'If nothing grows, keep patient because lavender is slow. Mold means too much water and not enough ventilation. Weak tall seedlings mean it needs more light.'
    ),
    (
      'french-lavender',
      'es',
      'La lavanda francesa es mas lenta y delicada que el aloe. Necesita luz, ventilacion y moderacion mas que riegos abundantes.',
      'Manténla humeda, pero no mojada. Si esta demasiado mojada, deja de regar. Si aparece moho, reduce el agua y aumenta la ventilacion.',
      'Dale mucha luz, sobre todo despues de germinar. Las plantulas largas y debiles indican de forma directa que necesita mas luz.',
      'Una zona luminosa y calida alrededor de 20-25 C es un buen inicio, pero la ventilacion importa tanto como el calor.',
      'Siembra las semillas en superficie sobre tierra ligera. Usa unas 5 semillas en un recipiente pequeno con drenaje.',
      'La lavanda sigue un ritmo mas lento: Dia 1-10 humedo pero no mojado con semillas en superficie, Dia 10-30 germinacion lenta con mas ventilacion, Dia 30-60 quitar la cubierta y dar mucha luz.',
      'Despues de unas 8 semanas, sacala al exterior al sol cuando las condiciones lo permitan.',
      'Los errores mas comunes son regar demasiado, tener poca ventilacion y no dar suficiente luz tras la germinacion.',
      'Si no sale nada, ten paciencia porque la lavanda es lenta. El moho indica demasiada agua y poca ventilacion. Las plantulas largas y debiles necesitan mas luz.'
    ),
    (
      'carolina-reaper',
      'en',
      'Carolina Reaper is the hardest plan. It needs warmth, patience, and steady moisture from the beginning.',
      'Keep it moist, not soaked. If the soil becomes too dry, add a little water. If it stays too wet, stop watering and improve airflow.',
      'After sprouts appear, give it lots of light. Weak stretched peppers usually need stronger light immediately.',
      'Keep it warm at around 20-25 C during the covered germination stage.',
      'Use 3-5 seeds in a small container with drainage holes and light soil. Cover the setup at first with foil or film that has tiny holes.',
      'Follow the pepper timing from the plan: Day 1-14 warm, moist, and covered, Day 14-30 open the cover gradually after sprouts, Day 30-60 remove the cover and give lots of light.',
      'After about 8 weeks, transplant it and move toward full sun.',
      'The biggest mistakes are cold conditions, overwatering, and weak light after germination.',
      'If nothing grows, remember pepper can take longer. If mold appears, open the cover more and water less. Bad smell means excess water or poor drainage.'
    ),
    (
      'carolina-reaper',
      'es',
      'Carolina Reaper es el plan mas dificil. Necesita calor, paciencia y humedad constante desde el principio.',
      'Manténla humeda, pero no empapada. Si la tierra se seca demasiado, anade un poco de agua. Si se mantiene demasiado mojada, deja de regar y mejora la ventilacion.',
      'Despues de brotar necesita mucha luz. Los pimientos debiles y estirados suelen necesitar luz mas intensa de inmediato.',
      'Mantén el cultivo calido, alrededor de 20-25 C durante la etapa cubierta de germinacion.',
      'Usa 3-5 semillas en un recipiente pequeno con agujeros de drenaje y tierra ligera. Cubre el conjunto al principio con film o foil con pequenos agujeros.',
      'Sigue el ritmo del plan: Dia 1-14 calido, humedo y cubierto, Dia 14-30 abrir la cubierta poco a poco tras los brotes, Dia 30-60 quitar la cubierta y dar mucha luz.',
      'Despues de unas 8 semanas, trasplanta y avanza hacia sol directo.',
      'Los errores mas importantes son el frio, el exceso de agua y la poca luz despues de germinar.',
      'Si no sale nada, recuerda que el pimiento puede tardar mas. Si aparece moho, abre mas la cubierta y riega menos. El mal olor indica exceso de agua o mal drenaje.'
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
    ('aloe','en',1,7,'Keep slightly moist, foil on','Keep aloe slightly moist while the cover stays on.','["Touch soil: slightly damp is correct","If too dry, add a little water","If too wet, do not water","Check for mold and open cover more if needed","Look for sprouts"]',1),
    ('aloe','en',7,21,'Sprouts appear, open foil slightly','Once sprouts appear, open the foil or film a little more.','["Open the cover a bit more each day","Make sure seedlings get good light","Do not overwater"]',2),
    ('aloe','en',21,40,'Remove foil, bright light','Remove the cover and move the seedlings into strong bright light.','["Remove foil completely","Keep the setup bright","Water lightly only when needed"]',3),
    ('aloe','en',40,60,'Keep the strongest and transplant','After 1-2 months, keep the 2-3 strongest plants and transplant them.','["Choose the strongest seedlings","Do not transplant too early","Use containers with drainage"]',4),
    ('aloe','es',1,7,'Mantener humedo, con film','Mantén el aloe ligeramente humedo mientras la cubierta sigue puesta.','["Tocar la tierra: ligeramente humeda es correcto","Si esta muy seca, anade un poco de agua","Si esta muy mojada, no riegues","Revisa moho y abre mas la cubierta si hace falta","Busca brotes"]',1),
    ('aloe','es',7,21,'Brotes, abrir el film un poco','Cuando aparezcan brotes, abre un poco mas el film o foil.','["Abre la cubierta un poco mas cada dia","Asegura buena luz","No riegues demasiado"]',2),
    ('aloe','es',21,40,'Quitar el film, mucha luz','Quita la cubierta y mueve las plantulas a una luz fuerte y abundante.','["Quita el film por completo","Mantén el cultivo muy luminoso","Riega ligeramente solo cuando haga falta"]',3),
    ('aloe','es',40,60,'Dejar las fuertes y trasplantar','Despues de 1-2 meses, deja las 2-3 plantas mas fuertes y trasplantalas.','["Elige las plantulas mas fuertes","No trasplantes demasiado pronto","Usa recipientes con drenaje"]',4),

    ('french-lavender','en',1,10,'Moist, not wet; seeds on surface','Keep lavender moist, not wet, and leave seeds on the surface.','["Touch soil: slightly damp is correct","If too dry, add a little water","If too wet, do not water","Check for mold and increase airflow","Look for slow early changes"]',1),
    ('french-lavender','en',10,30,'Slow germination, more airflow','Lavender germinates slowly, so increase ventilation and stay patient.','["Open the cover more","Keep strong light","Do not overwater slow trays"]',2),
    ('french-lavender','en',30,60,'Remove foil, lots of light','Remove the cover and keep the seedlings in lots of light.','["Remove cover fully","Keep the tray bright","Water lightly"]',3),
    ('french-lavender','en',60,80,'Move outside when ready','After about 8 weeks, move the plants outside into sun when conditions are suitable.','["Do not rush the move","Increase outdoor sun gradually","Keep only healthy seedlings"]',4),
    ('french-lavender','es',1,10,'Humedo, no mojado; semillas en superficie','Mantén la lavanda humeda, no mojada, y deja las semillas en superficie.','["Tocar la tierra: ligeramente humeda es correcto","Si esta muy seca, anade un poco de agua","Si esta muy mojada, no riegues","Revisa moho y aumenta la ventilacion","Observa cambios lentos"]',1),
    ('french-lavender','es',10,30,'Germinacion lenta, mas ventilacion','La lavanda germina despacio, asi que aumenta la ventilacion y ten paciencia.','["Abre mas la cubierta","Mantén buena luz","No riegues de mas las bandejas lentas"]',2),
    ('french-lavender','es',30,60,'Quitar el film, mucha luz','Quita la cubierta y mantén las plantulas con mucha luz.','["Quita la cubierta por completo","Mantén la bandeja muy luminosa","Riega ligeramente"]',3),
    ('french-lavender','es',60,80,'Sacar al exterior cuando toque','Despues de unas 8 semanas, saca las plantas al exterior al sol cuando las condiciones lo permitan.','["No hagas el cambio demasiado pronto","Aumenta el sol exterior poco a poco","Conserva solo las plantulas sanas"]',4),

    ('carolina-reaper','en',1,14,'Warm, moist, foil on','Keep Carolina Reaper warm, moist, and covered during the first stage.','["Touch soil: slightly damp is correct","If too dry, add a little water","If too wet, do not water","Check for mold and open cover more if needed","Be patient because pepper can take longer"]',1),
    ('carolina-reaper','en',14,30,'Sprouts, open foil gradually','Open the foil gradually as sprouts appear.','["Open the cover a little more each day","Increase light after sprouts","Do not overwater"]',2),
    ('carolina-reaper','en',30,60,'Remove foil, lots of light','Remove the cover and keep the seedlings in lots of light.','["Remove cover fully","Give strong light","Keep watering controlled"]',3),
    ('carolina-reaper','en',60,80,'Transplant and move toward full sun','After about 8 weeks, transplant and move toward direct sun.','["Transplant when strong enough","Do not rush too early","Use drainage and plenty of light"]',4),
    ('carolina-reaper','es',1,14,'Calor, humedad, con film','Mantén Carolina Reaper calida, humeda y cubierta durante la primera etapa.','["Tocar la tierra: ligeramente humeda es correcto","Si esta muy seca, anade un poco de agua","Si esta muy mojada, no riegues","Revisa moho y abre mas la cubierta si hace falta","Ten paciencia porque el pimiento puede tardar mas"]',1),
    ('carolina-reaper','es',14,30,'Brotes, abrir el film poco a poco','Abre el film poco a poco cuando aparezcan brotes.','["Abre la cubierta un poco mas cada dia","Aumenta la luz tras los brotes","No riegues demasiado"]',2),
    ('carolina-reaper','es',30,60,'Quitar el film, mucha luz','Quita la cubierta y mantén las plantulas con mucha luz.','["Quita la cubierta por completo","Dales luz fuerte","Mantén el riego bajo control"]',3),
    ('carolina-reaper','es',60,80,'Trasplantar y avanzar hacia sol directo','Despues de unas 8 semanas, trasplanta y avanza hacia sol directo.','["Trasplanta cuando ya esten fuertes","No te adelantes demasiado","Usa drenaje y mucha luz"]',4)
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
