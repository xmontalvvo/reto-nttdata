import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NotificationToastService } from '../../services/notification-toast.service';

@Component({
  selector: 'notification-toast',
  imports: [],
  templateUrl: './notification-toast.component.html',
  styleUrl: './notification-toast.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotificationToastComponent {
  readonly toastService = inject(NotificationToastService);
}
