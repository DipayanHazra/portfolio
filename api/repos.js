module.exports = async (req, res) => {
  try {
    const r = await fetch('https://api.github.com/users/DipayanHazra/repos?sort=updated&per_page=30', { headers: { 'User-Agent': 'portfolio' } });
    if (!r.ok) throw new Error();
    const list = (await r.json()).filter(x => !x.fork).slice(0, 4)
      .map(x => ({ name: x.name, url: x.html_url, about: x.description, lang: x.language }));
    res.setHeader('Cache-Control', 's-maxage=1800');
    res.status(200).json(list);
  } catch { res.status(200).json([]); }
};
