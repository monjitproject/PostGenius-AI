import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Copy, RotateCcw, Check, Smile } from 'lucide-react';

function EmojiGenerator() {
  const [darkMode] = useState(false);
  const navigate = useNavigate();
  const [input, setInput] = useState('');
  const [emojiSets, setEmojiSets] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!input.trim()) return;

    setLoading(true);
    setEmojiSets([]);

    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 1500));

    const generated = generateEmojiSets(input);
    setEmojiSets(generated);
    setLoading(false);
  };

  function generateEmojiSets(text) {
    const sets = [
      {
        name: 'Engagement Boosters',
        emojis: '🔥💥⚡🌟✨🎯🚀💪🎉💯',
      },
      {
        name: 'Positive Vibes',
        emojis: '😊🌈💖✨🌟💫🎈🎊🥳💝',
      },
      {
        name: 'Professional Touch',
        emojis: '📊💼📈🎯✅💡⚡🌟👑🤝',
      },
      {
        name: 'Fun & Casual',
        emojis: '😎🎉💃🕺🎈🎊🥳🤩😜💋',
      },
      {
        name: 'Inspirational',
        emojis: '🌟💫✨🌈💪🦋🌱🌺🌻💖',
      },
    ];

    return sets;
  }

  const handleCopy = (emojis) => {
    navigator.clipboard.writeText(emojis);
    toast.show('Emojis copied!', 'success');
  };

  const handleEmojiFy = () => {
    if (!input.trim()) return;

    const emojiMap = {
      happy: '😊',
      sad: '😢',
      love: '❤️',
      fire: '🔥',
      star: '⭐',
      money: '💰',
      success: '🏆',
      awesome: '🤩',
      great: '👍',
      best: '🥇',
      win: '🏆',
      fast: '⚡',
      new: '✨',
      cool: '😎',
      fun: '🎉',
      power: '💪',
      shine: '✨',
      strong: '💪',
      blessed: '🙏',
      excited: '🤩',
      amazing: '🤯',
      incredible: '🤯',
      fantastic: '🎉',
      wonderful: '😊',
      great: '👍',
      good: '👍',
      perfect: '✅',
      yes: '✅',
      no: '❌',
      thanks: '🙏',
      grateful: '🙏',
      thank: '🙏',
      win: '🏆',
      winning: '🏆',
      big: '💥',
      epic: '🔥',
      wow: '😮',
      omg: '😱',
      happy: '😊',
      joy: '😊',
      launch: '🚀',
      start: '🚀',
      begin: '🚀',
      growth: '📈',
      up: '📈',
      rise: '📈',
      success: '🏆',
      achieve: '🏆',
      best: '🥇',
      top: '🥇',
      leader: '👑',
      win: '🏆',
      work: '💼',
      business: '💼',
      office: '💼',
      meeting: '📊',
      data: '📊',
      analytics: '📈',
      chart: '📊',
      goal: '🎯',
      target: '🎯',
      focus: '🎯',
      strategy: '🎯',
      plan: '🎯',
      idea: '💡',
      thought: '💡',
      learn: '📚',
      teach: '📚',
      education: '📚',
      school: '📚',
      study: '📚',
      book: '📚',
      read: '📚',
      write: '✍️',
      create: '✨',
      create: '🎨',
      design: '🎨',
      art: '🎨',
      music: '🎵',
      song: '🎵',
      travel: '🌍',
      world: '🌍',
      earth: '🌍',
      nature: '🌿',
      tree: '🌳',
      flower: '🌸',
      food: '🍕',
      drink: '🍹',
      coffee: '☕',
      tea: '🍵',
      sport: '⚽',
      game: '🎮',
      play: '🎮',
      music: '🎵',
      movie: '🎬',
      film: '🎬',
      photo: '📸',
      picture: '📸',
      camera: '📸',
      love: '❤️',
      heart: '❤️',
      romance: '💕',
      couple: '💑',
      friend: '👫',
      family: '👨‍👩‍👧',
      birthday: '🎂',
      cake: '🎂',
      party: '🎉',
      celebrate: '🎉',
      celebrate: '🎊',
      gift: '🎁',
      present: '🎁',
      christmas: '🎄',
      christmas: '🎅',
      santa: '🎅',
      snow: '❄️',
      cold: '❄️',
      winter: '❄️',
      spring: '🌸',
      summer: '☀️',
      autumn: '🍂',
      fall: '🍂',
      warm: '☀️',
      hot: '🔥',
      cool: '❄️',
      new: '✨',
      year: '🎊',
      happy: '🎉',
      new: '🆕',
      start: '🚀',
      beginning: '🌱',
      end: '🔚',
      finish: '🏁',
      done: '✅',
      complete: '✅',
      ready: '✅',
      set: '✅',
      go: '🏃',
      run: '🏃',
      walk: '🚶',
      drive: '🚗',
      car: '🚗',
      bike: '🚲',
      train: '🚆',
      plane: '✈️',
      fly: '✈️',
      ship: '🚢',
      sail: '⛵',
      money: '💰',
      cash: '💰',
      rich: '💰',
      dollar: '💵',
      bitcoin: '₿',
      crypto: '💰',
      invest: '📈',
      stock: '📈',
      market: '📈',
      buy: '🛒',
      shop: '🛍️',
      store: '🏪',
      sale: '🏷️',
      discount: '🏷️',
      free: '🆓',
      gift: '🎁',
      bonus: '🎁',
      reward: '🏆',
      win: '🏆',
      phone: '📱',
      mobile: '📱',
      call: '📞',
      email: '📧',
      message: '💬',
      text: '💬',
      chat: '💬',
      talk: '💬',
      ask: '❓',
      question: '❓',
      answer: '💬',
      help: '🆘',
      support: '🤝',
      assist: '🤝',
      welcome: '👋',
      hello: '👋',
      hi: '👋',
      goodbye: '👋',
      bye: '👋',
      see: '👀',
      watch: '👀',
      look: '👀',
      view: '👀',
      share: '🔗',
      link: '🔗',
      connect: '🔗',
      join: '🔗',
      follow: '🔔',
      subscribe: '🔔',
      like: '👍',
      comment: '💬',
      save: '🔖',
      bookmark: '🔖',
      pin: '📌',
      favorite: '⭐',
      star: '⭐',
      heart: '❤️',
      love: '❤️',
      laugh: '😂',
      smile: '😊',
      cry: '😢',
      sad: '😢',
      angry: '😠',
      mad: '😠',
      surprised: '😮',
      shock: '😱',
      wow: '😮',
      cool: '😎',
      awesome: '🤩',
      amazing: '🤯',
      incredible: '🤯',
      perfect: '💯',
      best: '🥇',
      win: '🏆',
      good: '👍',
      great: '👍',
      bad: '👎',
      terrible: '👎',
      awful: '👎',
      ok: '👌',
      fine: '👍',
      yes: '✅',
      no: '❌',
      maybe: '🤔',
      think: '🤔',
      idea: '💡',
      think: '🧠',
      brain: '🧠',
      smart: '🧠',
      bright: '💡',
      light: '💡',
      bulb: '💡',
      idea: '💡',
      strategy: '🎯',
      plan: '🎯',
      goal: '🎯',
      target: '🎯',
      aim: '🎯',
      dream: '💭',
      vision: '👁️',
      future: '🔮',
      hope: '🌟',
      wish: '🌟',
      wish: '🌠',
      star: '✨',
      moon: '🌙',
      sun: '☀️',
      sky: '🌌',
      night: '🌃',
      night: '🌙',
      day: '☀️',
      morning: '🌅',
      evening: '🌆',
      sunset: '🌅',
      sunrise: '🌅',
      rainbow: '🌈',
      weather: '☀️',
      rain: '🌧️',
      cloud: '☁️',
      sun: '☀️',
      wind: '💨',
      storm: '⛈️',
      lightning: '⚡',
      thunder: '⚡',
      volcano: '🌋',
      mountain: '⛰️',
      hill: '⛰️',
      beach: '🏖️',
      sea: '🌊',
      ocean: '🌊',
      river: '🏞️',
      lake: '🏞️',
      island: '🏝️',
      forest: '🌲',
      tree: '🌳',
      cactus: '🌵',
      pine: '🌲',
      palm: '🌴',
      flower: '🌸',
      rose: '🌹',
      tulip: '🌷',
      sunflower: '🌻',
      blossom: '🌸',
      seed: '🌱',
      plant: '🌿',
      leaf: '🍃',
      apple: '🍎',
      orange: '🍊',
      banana: '🍌',
      grape: '🍇',
      strawberry: '🍓',
      watermelon: '🍉',
      pineapple: '🍍',
      peach: '🍑',
      cherry: '🍒',
      lemon: '🍋',
      avocado: '🥑',
      tomato: '🍅',
      potato: '🥔',
      carrot: '🥕',
      corn: '🌽',
      bread: '🍞',
      croissant: '🥐',
      bagel: '🥯',
      pancake: '🥞',
      cheese: '🧀',
      egg: '🥚',
      bacon: '🥓',
      chicken: '🍗',
      meat: '🍖',
      hot: '🌭',
      burger: '🍔',
      fries: '🍟',
      pizza: '🍕',
      sandwich: '🥪',
      taco: '🌮',
      burrito: '🌯',
      salad: '🥗',
      pasta: '🍝',
      spaghetti: '🍝',
      rice: '🍚',
      sushi: '🍣',
      ramen: '🍜',
      noodle: '🍜',
      soup: '🍲',
      stew: '🍲',
      curry: '🍛',
      fish: '🐟',
      seafood: '🦐',
      shrimp: '🦐',
      crab: '🦀',
      lobster: '🦞',
      oyster: '🦪',
      ice: '🍦',
      cream: '🍦',
      cake: '🍰',
      cupcake: '🧁',
      cookie: '🍪',
      donut: '🍩',
      chocolate: '🍫',
      candy: '🍬',
      lollipop: '🍭',
      honey: '🍯',
      jar: '🍯',
      milk: '🥛',
      tea: '🍵',
      coffee: '☕',
      latte: '☕',
      espresso: '☕',
      beer: '🍺',
      wine: '🍷',
      cocktail: '🍸',
      drink: '🍹',
      juice: '🧃',
      water: '💧',
      bottle: '🍾',
      champagne: '🍾',
      celebration: '🥂',
      toast: '🥂',
      soccer: '⚽',
      basketball: '🏀',
      football: '🏈',
      baseball: '⚾',
      tennis: '🎾',
      golf: '⛳',
      bowling: '🎳',
      ping: '🏓',
      paddle: '🏓',
      badminton: '🏸',
      hockey: '🏒',
      ice: '⛸️',
      skate: '⛸️',
      ski: '⛷️',
      snowboard: '🏂',
      surf: '🏄',
      swim: '🏊',
      dive: '🤿',
      run: '🏃',
      bike: '🚴',
      ride: '🚴',
      mountain: '🚵',
      bike: '🚵',
      hike: '🥾',
      walk: '🚶',
      dance: '💃',
      yoga: '🧘',
      meditate: '🧘',
      gym: '🏋️',
      lift: '🏋️',
      weight: '🏋️',
      exercise: '💪',
      fitness: '💪',
      boxing: '🥊',
      fight: '🥊',
      martial: '🥋',
      arts: '🥋',
      trophy: '🏆',
      medal: '🏅',
      award: '🏆',
      prize: '🏆',
      crown: '👑',
      king: '👑',
      queen: '👑',
      royal: '👑',
      boss: '👑',
      leader: '👑',
      champion: '🏆',
      winner: '🏆',
      star: '⭐',
      sparkle: '✨',
      shine: '✨',
      glow: '✨',
      flash: '⚡',
      bolt: '⚡',
      lightning: '⚡',
      zap: '⚡',
      explosion: '💥',
      boom: '💥',
      fire: '🔥',
      flame: '🔥',
      hot: '🔥',
      burning: '🔥',
      warning: '⚠️',
      caution: '⚠️',
      alert: '🚨',
      siren: '🚨',
      stop: '🛑',
      sign: '🛑',
      no: '🚫',
      ban: '🚫',
      forbidden: '🚫',
      100: '💯',
      perfect: '💯',
      true: '💯',
      check: '✅',
      tick: '✅',
      mark: '✅',
      approved: '✅',
      x: '❌',
      cross: '❌',
      wrong: '❌',
      error: '❌',
      add: '➕',
      plus: '➕',
      minus: '➖',
      less: '➖',
      divide: '➗',
      multiply: '✖️',
      times: '✖️',
      infinity: '♾️',
      forever: '♾️',
      loop: '🔄',
      repeat: '🔁',
      refresh: '🔄',
      reload: '🔄',
      sync: '🔄',
      arrows: '🔄',
      arrow: '➡️',
      up: '⬆️',
      down: '⬇️',
      left: '⬅️',
      right: '➡️',
      forward: '➡️',
      backward: '⬅️',
      top: '⬆️',
      bottom: '⬇️',
      southwest: '↙️',
      southeast: '↘️',
      northeast: '↗️',
      northwest: '↖️',
      shuffle: '🔀',
      random: '🔀',
      order: '🔢',
      numbers: '🔢',
      abc: '🔤',
      letters: '🔤',
      text: '🔤',
      font: '🔤',
      bold: '🅱️',
      italic: '🅾️',
      strikethrough: '💬',
      underline: '🖍️',
      link: '🔗',
      chain: '🔗',
      url: '🔗',
      bookmark: '🔖',
      save: '🔖',
      tag: '🏷️',
      label: '🏷️',
      price: '🏷️',
      key: '🔑',
      lock: '🔒',
      unlock: '🔓',
      padlock: '🔐',
      closed: '🔐',
      secure: '🔐',
      safe: '🔐',
      password: '🔑',
      key: '🔑',
      door: '🚪',
      gate: '🚪',
      bell: '🔔',
      notification: '🔔',
      alarm: '⏰',
      clock: '⏰',
      time: '⏰',
      hourglass: '⏳',
      sand: '⏳',
      timer: '⏱️',
      stopwatch: '⏱️',
      watch: '⌚',
      wrist: '⌚',
      calendar: '📅',
      date: '📅',
      schedule: '📅',
      appointment: '📅',
      envelope: '✉️',
      mail: '✉️',
      email: '📧',
      letter: '✉️',
      postcard: '📮',
      mailbox: '📮',
      post: '📮',
      package: '📦',
      box: '📦',
      parcel: '📦',
      delivery: '📦',
      shipping: '📦',
      truck: '🚚',
      van: '🚚',
      cargo: '🚛',
      pickup: '🛻',
      trailer: '🚛',
      construction: '🚧',
      site: '🚧',
      work: '🚧',
      building: '🏗️',
      crane: '🏗️',
      factory: '🏭',
      industrial: '🏭',
      house: '🏠',
      home: '🏠',
      building: '🏢',
      office: '🏢',
      apartment: '🏢',
      condo: '🏢',
      shop: '🏪',
      store: '🏪',
      mall: '🏬',
      supermarket: '🏬',
      grocery: '🏪',
      restaurant: '🍽️',
      cafe: '☕',
      coffee: '☕',
      bar: '🍺',
      pub: '🍺',
      hotel: '🏨',
      motel: '🏨',
      school: '🏫',
      university: '🏫',
      college: '🏫',
      hospital: '🏥',
      clinic: '🏥',
      medical: '🏥',
      bank: '🏦',
      money: '🏦',
      atm: '🏧',
      cash: '🏧',
      church: '⛪',
      mosque: '🕌',
      temple: '🛕',
      synagogue: '🕍',
      prayer: '🛕',
      worship: '🛕',
      grave: '⚰️',
      coffin: '⚰️',
      funeral: '⚰️',
      cemetery: '⚰️',
      grave: '🪦',
      headstone: '🪦',
    };

    let emojiText = text;
    let count = 0;

    Object.entries(emojiMap).forEach(([word, emoji]) => {
      const regex = new RegExp(`\\b${word}\\b`, 'gi');
      if (emojiText.match(regex)) {
        emojiText = emojiText.replace(regex, `$& ${emoji}`);
        count++;
      }
    });

    return { emojifiedText: emojiText, count };
  };

  const handleEmojiFyText = () => {
    if (!input.trim()) return;
    const result = handleEmojiFy();
    if (result.count === 0) {
      toast.show('No matching words found to emoji-fy', 'default');
    } else {
      navigator.clipboard.writeText(result.emojifiedText);
      toast.show(`Emoji-fied with ${result.count} emojis!`, 'success');
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 fade-in">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Smile size={40} className="text-yellow-500" />
          <h1 className="text-4xl md:text-5xl font-bold">Emoji Generator</h1>
        </div>
        <p className="text-xl text-secondary">
          Enhance your captions with relevant emoji combinations
        </p>
      </div>

      <div className="card mb-8">
        <div className="mb-6">
          <label className="block font-semibold mb-2">Your Text or Topic</label>
          <textarea
            className="textarea"
            placeholder="Paste your caption or describe your topic..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={4}
          />
        </div>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={handleGenerate}
            disabled={loading || !input.trim()}
            className="btn btn-primary flex-1 min-w-[200px]"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Generating emojis...
              </span>
            ) : (
              <>
                <Smile size={20} />
                Generate Emoji Sets
              </>
            )}
          </button>
          <button
            onClick={handleEmojiFyText}
            disabled={!input.trim()}
            className="btn btn-secondary flex-1 min-w-[200px]"
          >
            <Sparkles size={20} />
            Emoji-fy My Text
          </button>
        </div>
      </div>

      {emojiSets.length > 0 && (
        <div className="grid gap-4">
          {emojiSets.map((set, index) => (
            <div key={index} className="card">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-lg">{set.name}</h3>
                <button
                  onClick={() => handleCopy(set.emojis)}
                  className="btn btn-sm btn-secondary"
                >
                  <Copy size={16} />
                  Copy
                </button>
              </div>
              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 p-6 rounded-xl">
                <p className="text-4xl font-medium">{set.emojis}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {loading && (
        <div className="grid gap-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="card">
              <div className="skeleton h-6 w-1/3 rounded mb-3"></div>
              <div className="skeleton h-16 w-full rounded-lg"></div>
            </div>
          ))}
        </div>
      )}

      {!loading && emojiSets.length === 0 && input && (
        <div className="text-center py-12">
          <RotateCcw size={48} className="mx-auto mb-4 text-primary" />
          <p className="text-xl text-secondary">Click "Generate Emoji Sets" to create your emojis</p>
        </div>
      )}
    </div>
  );
}

function toast({ message, type = 'default' }) {
  const existing = document.getElementById('postgenius-toast');
  if (existing) {
    existing.remove();
  }

  const toast = document.createElement('div');
  toast.id = 'postgenius-toast';
  toast.className = 'toast';
  toast.textContent = message;

  if (type === 'success') {
    toast.style.borderLeft = '4px solid #22c55e';
  }

  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

function RotateCcw({ size = 20, className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 12" />
      <path d="M3 3v9h9" />
    </svg>
  );
}

function Sparkles({ size = 20, className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    </svg>
  );
}

export default EmojiGenerator;
