import { Component, OnInit } from '@angular/core';
import { PollService } from '../../services/poll';
import { Poll } from '../../models/poll.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VoteOption } from '../../models/vote-option.model';


@Component({
  selector: 'app-poll',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './poll.html',
  styleUrl: './poll.css',
})
export class PollComponent implements OnInit {
[x: string]: any;

  newPoll: Poll = {
    id: 0,
    question: '',
    voteOptions: [
      { id: 0, optionName: '', voteNumber: 0},
      { id: 1, optionName: '', voteNumber: 0},  
    ]
  };

  numberOfVoteOptions: number = 2;

  removeVoteOptionById(voteOptionId: number) {
    this.newPoll = {
      ...this.newPoll,
      voteOptions: this.newPoll.voteOptions.filter(voteOption => voteOption.id !== voteOptionId)
    };
  }

  addOption() {
    const newVoteOption: VoteOption = {
      id: this.numberOfVoteOptions,
      optionName: '',
      voteNumber: 0
    }
    this.newPoll = {
      ...this.newPoll,
      voteOptions: [...this.newPoll.voteOptions, newVoteOption]
    }
    this.numberOfVoteOptions++;
  }

  createPoll() {
    if(this.newPoll.question === '') {
      alert("Poll question cannot be empty");
      return
    }

    for(const voteOption of this.newPoll.voteOptions) {
      if(voteOption.optionName === '') {
        alert("Poll option is empty");
        return
      }
    }

    this.pollService.createPoll(this.newPoll).subscribe({
      next: (createdPoll) => {
        this.newPoll = {
          id: 0,
          question: '',
          voteOptions: [
            { id: 0, optionName: '', voteNumber: 0},
            { id: 1, optionName: '', voteNumber: 0},  
          ]
        };
        this.loadPolls();
      },
      error: (error) => {
        console.log("Error creating a poll: " + JSON.stringify(error));
      }
    });
  }

  polls: Poll[] = [];
  constructor(private pollService: PollService) {}

  ngOnInit(): void {
    this.loadPolls();
  }

  loadPolls() {
    this.pollService.getPolls().subscribe({
      next: (data) => {
        this.polls = data;
        
      },
      error: (error) => {
        console.log("Error while loading polls: " + error);
      }
    }
    );
  }

  vote(pollId: number, voteOptionId: number) {
    const poll = this.polls.find(p => p.id === pollId);
    const voteOption = poll?.voteOptions.find(v => v.id === voteOptionId)
    if(voteOption) {
      voteOption.voteNumber++;
    }
    this.pollService.vote({pollId: pollId, voteOptionId: voteOptionId}).subscribe({
      error: (error) => {
        if(voteOption) {
          voteOption.voteNumber--;
        }
        console.log("Error while voting: " + error);
      }
    });
  }
}
