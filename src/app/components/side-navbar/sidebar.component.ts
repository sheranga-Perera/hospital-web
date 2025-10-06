import { Component, Input } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [NgIf, NgFor, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  @Input() collapsed = false;

  showFavorites = false;
  activeTab: string | null = null;

  favorites = [
    { name: 'Scheduler', link: '/scheduler' },
    { name: 'Patient Search', link: '/patients' }
  ];

  toggleFavorites() {
    this.showFavorites = !this.showFavorites;
  }

  setActiveTab(tab: string) {
    this.activeTab = this.activeTab === tab ? null : tab;
  }
}
