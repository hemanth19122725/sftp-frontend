import { Component } from '@angular/core';
import { SftpService } from '../sftp.service';
@Component({
  selector: 'app-sftp',
  standalone: false,
  templateUrl: './sftp.component.html',
  styleUrl: './sftp.component.css'
})

export class SftpComponent {
  connectData = { host: '', username: '', password: '', remote_path: '' };
  fileList: string[] = [];
  uploadFileInput?: File;
  downloadFilename = '';
  deleteFilename = '';
  messages: string[] = [];

  constructor(private sftp: SftpService) {}

  connect() {
    this.sftp.connect(this.connectData).subscribe({
      next: res => this.messages.push('Connected'),
      error: err => this.messages.push('Connect error: ' + err.error?.error)
    });
  }

  listFiles() {
    this.sftp.listFiles().subscribe({
      next: res => { this.fileList = res.files; },
      error: err => this.messages.push('List error: ' + err.error?.error)
    });
  }

  onFileSelected(event: any) {
    this.uploadFileInput = event.target.files[0];
  }

  upload() {
    if (this.uploadFileInput)
      this.sftp.uploadFile(this.uploadFileInput).subscribe({
        next: res => this.messages.push('Uploaded: ' + res.remote_path),
        error: err => this.messages.push('Upload error: ' + err.error?.error)
      });
  }

  download() {
    this.sftp.downloadFile(this.downloadFilename).subscribe({
      next: res => this.messages.push('Downloaded to: ' + res.local_path),
      error: err => this.messages.push('Download error: ' + err.error?.error)
    });
  }

  delete() {
    this.sftp.deleteFile(this.deleteFilename).subscribe({
      next: res => this.messages.push('Deleted: ' + res.remote_path),
      error: err => this.messages.push('Delete error: ' + err.error?.error)
    });
  }

  disconnect() {
    this.sftp.disconnect().subscribe({
      next: res => this.messages.push('Disconnected'),
      error: err => this.messages.push('Disconnect error')
    });
  }
}
