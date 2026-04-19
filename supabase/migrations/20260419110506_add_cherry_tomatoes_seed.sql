insert into public.seed_types (
  slug,
  name_en,
  name_es,
  difficulty,
  ideal_temp_c_min,
  ideal_temp_c_max,
  germination_days_min,
  germination_days_max,
  watering_summary,
  light_summary,
  sort_order
)
values
  (
    'cherry-tomatoes',
    'Cherry Tomatoes',
    'Tomates Cherry',
    'moderate',
    21.0,
    27.0,
    5,
    12,
    'Keep the mix evenly moist during germination, then shift toward deeper but less frequent watering as seedlings establish.',
    'Strong light is essential early so tomato seedlings stay compact and sturdy.',
    4
  )
on conflict (slug) do update
set
  name_en = excluded.name_en,
  name_es = excluded.name_es,
  difficulty = excluded.difficulty,
  ideal_temp_c_min = excluded.ideal_temp_c_min,
  ideal_temp_c_max = excluded.ideal_temp_c_max,
  germination_days_min = excluded.germination_days_min,
  germination_days_max = excluded.germination_days_max,
  watering_summary = excluded.watering_summary,
  light_summary = excluded.light_summary,
  sort_order = excluded.sort_order,
  is_active = true,
  updated_at = timezone('utc', now());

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
      'en',
      'Cherry tomatoes are a forgiving indoor-start crop when warmth and light are handled well. They move faster than pepper, but they punish weak light quickly.',
      'Keep the mix evenly moist through germination and early emergence. Once seedlings are established, water more deeply but let the top surface dry slightly between cycles.',
      'Give strong light as soon as sprouts appear. Tomatoes stretch fast under weak windows, so a bright south exposure or grow light is worth it.',
      'Aim for a warm setup around 21-27 C while seeds are germinating, then keep seedlings warm and bright rather than cool and damp.',
      'Use a light seed-starting mix in small cells or cups with drainage. Sow shallowly, cover lightly, and label the tray because tomatoes move quickly once conditions are right.',
      'Expect sprouts in about 5-12 days if warmth is steady. After emergence, remove extra cover fast and keep airflow moving so stems do not soften.',
      'Transplant when seedlings have true leaves and enough stem strength to handle potting up. Tomatoes can be planted deeper at transplant to encourage stronger rooting.',
      'The biggest mistakes are weak light, crowding too many seedlings together, and keeping the tray wet after sprouts are already up.',
      'If nothing grows, check whether the tray stayed too cool. Leggy seedlings mean the light is too weak or too far away. Yellowing and a swampy smell usually point to overwatering and poor airflow.'
    ),
    (
      'es',
      'Los tomates cherry son agradecidos para empezar en interior si se controlan bien el calor y la luz. Avanzan mas rapido que el pimiento, pero castigan enseguida la falta de luz.',
      'Mantén el sustrato uniformemente humedo durante la germinacion y la salida inicial. Cuando las plantulas ya esten establecidas, riega con mas profundidad pero deja que la superficie se seque un poco entre riegos.',
      'Dales luz fuerte en cuanto aparezcan brotes. El tomate se espiga muy rapido con poca luz, asi que una ventana muy luminosa o una lampara merece la pena.',
      'Busca un entorno calido de unos 21-27 C durante la germinacion, y despues mantén las plantulas calidas y luminosas en vez de frias y humedas.',
      'Usa una mezcla ligera para semilleros en alveolos pequenos o vasos con drenaje. Siembra poco profundo, cubre ligeramente y etiqueta la bandeja porque el tomate acelera en cuanto las condiciones son buenas.',
      'Lo normal es ver brotes entre 5 y 12 dias si el calor ha sido estable. Despues de brotar, retira pronto la cubierta extra y mantén ventilacion para que los tallos no se ablanden.',
      'Trasplanta cuando las plantulas tengan hojas verdaderas y suficiente firmeza de tallo para pasar a una maceta mayor. El tomate puede enterrarse mas profundo al trasplantar para reforzar las raices.',
      'Los errores mas comunes son poca luz, demasiadas plantulas amontonadas y mantener la bandeja mojada cuando ya han brotado.',
      'Si no sale nada, revisa si la bandeja se mantuvo demasiado fria. Las plantulas espigadas indican falta de luz o una luz demasiado lejana. El amarilleo y el olor a charco suelen apuntar a exceso de agua y poca ventilacion.'
    )
) as payload(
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
join public.seed_types on seed_types.slug = 'cherry-tomatoes'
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
    ('en',1,7,'Warm sowing, light moisture','Keep the cherry tomato tray warm and evenly moist while seeds settle in.','["Touch soil: evenly moist is correct","If the surface dries, add a little water","Keep the tray warm and bright","Check the cover daily for stale humidity","Look for the first sprouts"]',1),
    ('en',8,18,'Sprouts up, remove extra cover','As seedlings emerge, move quickly into stronger light and more airflow.','["Open or remove the cover once seedlings appear","Move seedlings under strong light","Rotate the tray if light is one-sided","Avoid soaking the mix after emergence"]',2),
    ('en',19,35,'Build stocky seedlings','This is the stage to prevent stretching and crowding. Keep tomatoes bright, warm, and lightly spaced.','["Keep strong light close to the seedlings","Thin crowded cells if needed","Water only when the top starts to dry slightly","Run airflow gently if stems look soft"]',3),
    ('en',36,70,'Pot up and strengthen roots','Once seedlings have true leaves, transplant them deeper and keep growth steady.','["Transplant only sturdy seedlings","Bury part of the stem when potting up","Keep warmth and strong light after transplant","Add support later if growth gets tall"]',4),
    ('es',1,7,'Siembra calida, humedad ligera','Mantén la bandeja de tomate cherry calida y con humedad uniforme mientras la semilla se acomoda.','["Toca la tierra: humedad uniforme es correcto","Si la superficie se seca, anade un poco de agua","Mantén la bandeja calida y luminosa","Revisa la cubierta cada dia para evitar humedad estancada","Busca los primeros brotes"]',1),
    ('es',8,18,'Brotes fuera, retirar cubierta extra','Cuando salgan las plantulas, pasa rapido a mas luz y mas ventilacion.','["Abre o quita la cubierta cuando aparezcan brotes","Mueve las plantulas a luz fuerte","Gira la bandeja si la luz llega de un solo lado","Evita empapar el sustrato tras brotar"]',2),
    ('es',19,35,'Formar plantulas compactas','Esta es la etapa clave para evitar espigamiento y exceso de densidad. Mantén los tomates con mucha luz, calor y algo de espacio.','["Mantén la luz fuerte cerca de las plantulas","Aclara alveolos muy cargados si hace falta","Riega solo cuando la parte superior empiece a secarse un poco","Usa ventilacion suave si los tallos se ven blandos"]',3),
    ('es',36,70,'Trasplanta y fortalece raices','Cuando tengan hojas verdaderas, trasplanta mas profundo y mantén un crecimiento estable.','["Trasplanta solo plantulas firmes","Entierra parte del tallo al cambiar de maceta","Mantén calor y luz fuerte despues del trasplante","Anade soporte mas adelante si crecen altas"]',4)
) as payload(
  locale,
  day_start,
  day_end,
  title,
  description,
  checklist_items,
  sort_order
)
join public.seed_types on seed_types.slug = 'cherry-tomatoes'
on conflict (seed_type_id, locale, sort_order) do update
set
  day_start = excluded.day_start,
  day_end = excluded.day_end,
  title = excluded.title,
  description = excluded.description,
  checklist_items = excluded.checklist_items,
  updated_at = timezone('utc', now());
