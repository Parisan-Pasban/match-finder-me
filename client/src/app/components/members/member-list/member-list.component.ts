import { Component, inject, OnInit } from '@angular/core';
import { AccountService } from '../../../services/account.service';
import { Observable } from 'rxjs';
import { Member } from '../../../models/member.model';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';



@Component({
  selector: 'app-member-list',
  imports: [MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './member-list.component.html',
  styleUrl: './member-list.component.scss'
})
export class MemberListComponent implements OnInit {
  accountService = inject(AccountService);

  members: Member[] | undefined

  ngOnInit(): void {
    this.getAll();
  }

  getAll(): void {
    let allMembers$: Observable<Member[]> = this.accountService.getAll();

    allMembers$.subscribe({
      next: (res) => {
        console.log(res);

        this.members = res;
      },
    });
  }
}