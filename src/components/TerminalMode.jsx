import { useEffect, useMemo, useRef, useState } from 'react';
import { education, experiences, awards, certifications, languages, profile, qualities, skillGroups, fileMap } from '../data/cvData.js';
import './terminal.css';

const BOOT = [
  { type: 'sys', text: 'Admin CV Terminal 3.0 initialized.' },
  { type: 'sys', text: 'Secure session opened for lady_admin.' },
  { type: 'hint', text: 'Type help to list available commands.' },
];

function toLines(items, type = 'out') {
  return items.map((text) => ({ type, text }));
}

export default function TerminalMode({ onSwitchMode }) {
  const [lines, setLines] = useState(BOOT);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState([]);
  const [cursor, setCursor] = useState(-1);
  const inputRef = useRef(null);
  const outputRef = useRef(null);

  const commands = useMemo(() => ({
    help: () => [
      'available commands:',
      ' help        show all commands',
      ' whoami      show profile summary',
      ' skills      list technical skills',
      ' experience  list experiences',
      ' education   show education history',
      ' projects    show awards and projects',
      ' certs       show certifications',
      ' languages   show languages',
      ' contact     show contact details',
      ' qualities   show soft skills',
      ' summary     show quick metrics',
      ' ls          list pseudo-files',
      ' cat <file>  read a pseudo-file',
      ' pwd         show current folder',
      ' date        show local date',
      ' neofetch    system card',
      ' dashboard   switch to dashboard mode',
      ' clear       clear terminal output',
    ],
    whoami: () => [profile.name, profile.title, profile.subtitle, profile.location, profile.bio],
    skills: () => skillGroups.flatMap((g) => [g.name + ' [' + g.level + '%]', ...g.items.map((i) => ' - ' + i), '']),
    experience: () => experiences.flatMap((e) => [e.role + ' — ' + e.company, e.period + ' • ' + e.status, ...e.details.map((d) => ' - ' + d), '']),
    education: () => education.map((e) => e.period + ' → ' + e.degree),
    projects: () => awards.flatMap((a) => [a.rank + ' | ' + a.date + ' | ' + a.title, ' ' + a.description, '']),
    certs: () => certifications.map((c) => c.name + ' — ' + c.date + ' — ' + c.issuer),
    languages: () => languages.map((l) => l.name + ' → ' + l.level + ' (' + l.percent + '%)'),
    contact: () => [profile.email, ...profile.phones, profile.location, profile.github],
    qualities: () => qualities.map((q) => '- ' + q),
    summary: () => [
      'experiences=' + experiences.length,
      'skill_groups=' + skillGroups.length,
      'awards=' + awards.length,
      'certifications=' + certifications.length,
      'languages=' + languages.length,
    ],
    ls: () => Object.keys(fileMap).concat(['dashboard.ui']),
    pwd: () => ['/home/lady_admin/cv-console'],
    date: () => [new Date().toLocaleString('fr-FR')],
    neofetch: () => [
      '         .-=*##*-',
      '      :+#%%%%%%%%*-',
      '    .*%%%%%#*+=-   OS: Parrot CV Edition',
      '   -%%%%%-         Host: lady-admin-panel',
      '   %%%%%:          Role: SysAdmin / DevOps / Frontend',
      '   #%%%%+.         Theme: Cyber Pink Terminal',
      '    =#%%%%#*=-',
      '      .-+*###:',
    ],
    dashboard: () => {
      onSwitchMode('dashboard');
      return ['switching to dashboard mode...'];
    },
    clear: () => 'CLEAR',
  }), [onSwitchMode]);

  function runCommand(raw) {
    const cmdLine = raw.trim();
    if (!cmdLine) return;

    const promptLine = { type: 'cmd', text: 'lady_admin@parrot:~$ ' + cmdLine };
    setHistory((prev) => [...prev, cmdLine]);
    setCursor(-1);

    const [command, ...args] = cmdLine.split(/\s+/);

    if (command === 'cat') {
      const file = args[0];
      if (!file) {
        setLines((prev) => [...prev, promptLine, { type: 'err', text: 'usage: cat <file>' }]);
        return;
      }
      if (!fileMap[file]) {
        setLines((prev) => [...prev, promptLine, { type: 'err', text: 'cat: ' + file + ': no such file' }]);
        return;
      }
      setLines((prev) => [...prev, promptLine, ...toLines(fileMap[file])]);
      return;
    }

    const handler = commands[command];
    if (!handler) {
      setLines((prev) => [...prev, promptLine, { type: 'err', text: 'unknown command: ' + command }]);
      return;
    }

    const result = handler();
    if (result === 'CLEAR') {
      setLines(BOOT);
      return;
    }
    setLines((prev) => [...prev, promptLine, ...toLines(result)]);
  }

  function onKeyDown(event) {
    if (event.key === 'Enter') {
      runCommand(value);
      setValue('');
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!history.length) return;
      const next = cursor === -1 ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setValue(history[next]);
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!history.length) return;
      if (cursor <= 0) {
        setCursor(-1);
        setValue('');
        return;
      }
      const next = cursor + 1;
      setCursor(next);
      setValue(history[next] || '');
    }

    if (event.key === 'Tab') {
      event.preventDefault();
      const matches = Object.keys(commands).concat('cat').filter((name) => name.startsWith(value.trim()));
      if (matches.length === 1) setValue(matches[0]);
    }
  }

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const el = outputRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  return (
    <section className="terminal-mode">
      <div className="terminal-window">
        <div className="terminal-topbar">
          <div className="traffic-lights">
            <span className="light red" />
            <span className="light yellow" />
            <span className="light green" />
          </div>
          <div className="terminal-tab">lady_admin@parrot: ~/cv-console</div>
          <button className="switch-button" onClick={() => onSwitchMode('dashboard')}>dashboard</button>
        </div>

        <div className="terminal-statusbar">
          <div><span>session</span><strong>interactive</strong></div>
          <div><span>user</span><strong>lady_admin</strong></div>
          <div><span>tip</span><strong>help / ls / cat about.txt</strong></div>
        </div>

        <div className="terminal-screen" ref={outputRef} onClick={() => inputRef.current?.focus()}>
          {lines.map((line, index) => (
            <div key={index} className={`term-line ${line.type}`}>{line.text}</div>
          ))}

          <div className="term-input-row">
            <span className="prompt">lady_admin@parrot:~$</span>
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              className="term-input"
              autoComplete="off"
              spellCheck="false"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
