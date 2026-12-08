import { Component, ElementRef, ViewChild, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PROFILE } from '../../data/portfolio.data';

interface TerminalLine {
  type: 'cmd' | 'out' | 'accent';
  text: string;
}

@Component({
  selector: 'app-dev-terminal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="terminal glass-card" (click)="focusInput()">
      <div class="terminal-header">
        <div class="dots">
          <span class="dot red"></span>
          <span class="dot yellow"></span>
          <span class="dot green"></span>
        </div>
        <span class="terminal-title font-mono">sanjivani&#64;portfolio:~</span>
        <span class="terminal-badge font-mono">zsh</span>
      </div>

      <div class="terminal-body font-mono" #scrollBody>
        @for (line of lines(); track $index) {
          <div class="line" [class]="line.type">{{ line.text }}</div>
        }

        <form class="input-row" (ngSubmit)="runCommand(commandInput)">
          <span class="prompt">❯</span>
          <input
            #cmdInput
            type="text"
            [(ngModel)]="commandInput"
            name="cmd"
            placeholder="type 'help' or click a command..."
            autocomplete="off"
            spellcheck="false"
          />
        </form>
      </div>

      <div class="quick-cmds font-mono">
        @for (cmd of quickCommands; track cmd) {
          <button type="button" class="chip" (click)="$event.stopPropagation(); runCommand(cmd)">
            {{ cmd }}
          </button>
        }
      </div>
    </div>
  `,
  styles: [`
    .terminal {
      display: flex;
      flex-direction: column;
      overflow: hidden;
      background: rgba(26, 16, 48, 0.96);
      border: 1px solid rgba(124, 58, 237, 0.25);
      box-shadow: 0 24px 55px -16px rgba(91, 33, 182, 0.28), 0 0 36px -14px rgba(167, 139, 250, 0.3);
    }
    .terminal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.75rem 1rem;
      background: rgba(21, 14, 38, 0.86);
      border-bottom: 1px solid rgba(148, 163, 184, 0.12);
    }
    .dots {
      display: flex;
      gap: 0.45rem;
    }
    .dot {
      width: 11px;
      height: 11px;
      border-radius: 50%;
    }
    .red { background: #fb7185; }
    .yellow { background: #fbbf24; }
    .green { background: #34d399; }
    .terminal-title {
      font-size: 0.78rem;
      color: #c4b5fd;
    }
    .terminal-badge {
      font-size: 0.7rem;
      color: #ddd6fe;
      padding: 0.15rem 0.45rem;
      border-radius: 0.35rem;
      background: rgba(196, 181, 253, 0.14);
    }
    .terminal-body {
      padding: 1rem 1.15rem;
      height: 230px;
      overflow-y: auto;
      font-size: 0.82rem;
      line-height: 1.55;
      display: flex;
      flex-direction: column;
      gap: 0.32rem;
    }
    .line.cmd { color: #c4b5fd; }
    .line.out { color: #e2dcf5; }
    .line.accent { color: #f0abfc; }
    .input-row {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-top: 0.25rem;
    }
    .prompt {
      color: #e879f9;
      font-weight: 700;
    }
    input {
      flex: 1;
      background: transparent;
      border: none;
      outline: none;
      color: #faf8ff;
      font-family: var(--font-mono);
      font-size: 0.82rem;
    }
    .quick-cmds {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      padding: 0.7rem 1rem;
      border-top: 1px solid rgba(148, 163, 184, 0.1);
      background: rgba(18, 12, 33, 0.58);
    }
    .chip {
      background: rgba(196, 181, 253, 0.12);
      border: 1px solid rgba(196, 181, 253, 0.28);
      color: #ddd6fe;
      padding: 0.25rem 0.6rem;
      border-radius: 0.4rem;
      font-family: var(--font-mono);
      font-size: 0.74rem;
      cursor: pointer;
      transition: background 0.2s ease, transform 0.2s ease;
    }
    .chip:hover {
      background: rgba(196, 181, 253, 0.22);
      transform: translateY(-1px);
    }
  `]
})
export class DevTerminalComponent {
  @ViewChild('cmdInput') cmdInput!: ElementRef<HTMLInputElement>;
  @ViewChild('scrollBody') scrollBody!: ElementRef<HTMLDivElement>;

  commandInput = '';
  readonly quickCommands = ['whoami', 'impact', 'skills', 'projects', 'contact', 'clear'];

  readonly lines = signal<TerminalLine[]>([
    { type: 'accent', text: '// Sanjivani.dev Interactive Shell v2.0' },
    { type: 'cmd', text: '❯ whoami' },
    { type: 'out', text: `${PROFILE.name} — ${PROFILE.role} (3+ yrs exp)` },
    { type: 'out', text: 'Stack: Angular, React, Node.js, NestJS, Playwright, Agentic AI' },
    { type: 'out', text: "Type 'help' or click a command below." }
  ]);

  focusInput(): void {
    this.cmdInput?.nativeElement.focus();
  }

  runCommand(raw: string): void {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    this.commandInput = '';

    if (cmd === 'clear') {
      this.lines.set([{ type: 'accent', text: '// Terminal cleared. Ready.' }]);
      return;
    }

    const next: TerminalLine[] = [...this.lines(), { type: 'cmd', text: `❯ ${cmd}` }];

    switch (cmd) {
      case 'whoami':
        next.push(
          { type: 'accent', text: `${PROFILE.name} | B.Tech Computer Engineering (DBATU, 8.4 CGPA)` },
          { type: 'out', text: 'Software Developer @ Kizora Software Private Limited (Sep 2023 – Present)' }
        );
        break;
      case 'impact':
        next.push(
          { type: 'accent', text: '• +25% scalability & 2X user traffic via Angular + Node.js migration' },
          { type: 'accent', text: '• -40% API latency on financial transactions (Express + Mongoose)' },
          { type: 'accent', text: '• -25% critical bugs via Playwright E2E in CI/CD' },
          { type: 'accent', text: '• CEO Appreciation Award @ Kizora + 300+ DSA problems solved' }
        );
        break;
      case 'skills':
        next.push(
          { type: 'out', text: 'Frontend: Angular, React, React Native, RxJS, NgRx, Redux Toolkit' },
          { type: 'out', text: 'Backend:  Node.js, Express.js, NestJS, Prisma, Mongoose' },
          { type: 'out', text: 'Data/Ops: MongoDB, PostgreSQL, MySQL, Azure, Docker, CI/CD, Agentic AI' }
        );
        break;
      case 'projects':
        next.push(
          { type: 'accent', text: '1. FastTrackInvo — Full Stack Invoice Automation (Angular, Node, JWT, Playwright)' },
          { type: 'accent', text: '2. QuickCart — On-Demand Grocery Platform (React, NestJS, PostgreSQL, Prisma)' }
        );
        break;
      case 'contact':
        next.push(
          { type: 'out', text: `Email:    ${PROFILE.email}` },
          { type: 'out', text: `Phone:    ${PROFILE.phone}` },
          { type: 'out', text: `GitHub:   ${PROFILE.githubLabel}` },
          { type: 'out', text: `LinkedIn: ${PROFILE.linkedinLabel}` }
        );
        break;
      case 'help':
        next.push({
          type: 'out',
          text: 'Available commands: whoami, impact, skills, projects, contact, clear'
        });
        break;
      default:
        next.push({
          type: 'out',
          text: `Command not found: '${cmd}'. Try 'help', 'whoami', 'impact', 'skills', 'projects'.`
        });
    }

    this.lines.set(next);
    setTimeout(() => {
      if (this.scrollBody?.nativeElement) {
        this.scrollBody.nativeElement.scrollTop = this.scrollBody.nativeElement.scrollHeight;
      }
    });
  }
}
