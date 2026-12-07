export async function kielceImages(): Promise<Record<string, string>> {
  const originals = {
  'IMG20210527143858.jpg': (await import('../assets-web/travel/kielce/IMG20210527143858.webp')).default,
  'IMG20210527143904.jpg': (await import('../assets-web/travel/kielce/IMG20210527143904.webp')).default,
  'IMG20210527144249.jpg': (await import('../assets-web/travel/kielce/IMG20210527144249.webp')).default,
  'IMG20210527154048.jpg': (await import('../assets-web/travel/kielce/IMG20210527154048.webp')).default,
  'IMG20210527154049.jpg': (await import('../assets-web/travel/kielce/IMG20210527154049.webp')).default,
  'IMG20210527155930.jpg': (await import('../assets-web/travel/kielce/IMG20210527155930.webp')).default,
  'IMG20210621120839.jpg': (await import('../assets-web/travel/kielce/IMG20210621120839.webp')).default,
  'IMG20210621133039.jpg': (await import('../assets-web/travel/kielce/IMG20210621133039.webp')).default,
  'IMG20210707224647.jpg': (await import('../assets-web/travel/kielce/IMG20210707224647.webp')).default,
  'IMG20210712204949.jpg': (await import('../assets-web/travel/kielce/IMG20210712204949.webp')).default,
  'IMG20210714101826.jpg': (await import('../assets-web/travel/kielce/IMG20210714101826.webp')).default,
  'IMG20210714212749.jpg': (await import('../assets-web/travel/kielce/IMG20210714212749.webp')).default,
  'IMG20210715124535.jpg': (await import('../assets-web/travel/kielce/IMG20210715124535.webp')).default,
  'IMG20210715210210.jpg': (await import('../assets-web/travel/kielce/IMG20210715210210.webp')).default,
  'IMG20210716074551.jpg': (await import('../assets-web/travel/kielce/IMG20210716074551.webp')).default,
  'IMG20210719103429.jpg': (await import('../assets-web/travel/kielce/IMG20210719103429.webp')).default
  };
  return Object.fromEntries(Object.entries(originals).map(([name, image]) => [name, image.src]));
}
