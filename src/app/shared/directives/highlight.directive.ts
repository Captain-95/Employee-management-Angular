import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
})
export class HighlightDirective {

  @Input() highlightColor: string = '#fff8e1';
  @Input() defaultBg:      string = 'transparent';

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnInit() {
    this.el.nativeElement.style.transition = 'background-color 0.3s ease';
    this.setBg(this.defaultBg);
  }

  @HostListener('mouseenter') onEnter() {
    this.setBg(this.highlightColor);
  }
  @HostListener('mouseleave') onLeave() {
    this.setBg(this.defaultBg);
  }

  private setBg(color: string) {
    this.el.nativeElement.style.backgroundColor = color;
  }

}
