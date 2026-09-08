import { Component, inject, OnInit } from '@angular/core';
import { AccountService } from '../../../services/account.service';
import { Observable } from 'rxjs';
import { LoggedIn } from '../../../models/logged-in.model';

@Component({
  selector: 'app-member-list',
  imports: [],
  templateUrl: './member-list.component.html',
  styleUrl: './member-list.component.scss'
})
export class MemberListComponent implements OnInit {
accountService = inject(AccountService);

  members: LoggedIn[] | undefined

  ngOnInit(): void {
    this.getAll();
  }

  getAll(): void {
    let allMembers$: Observable<LoggedIn[]> = this.accountService.getAll();

    allMembers$.subscribe({
      next: (res) => {
        console.log(res);

        this.members = res;
      },
    });
  }
}