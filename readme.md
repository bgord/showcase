# showcase

[![Deploy](https://github.com/bgord/showcase/actions/workflows/deploy-server.yml/badge.svg)](https://github.com/bgord/showcase/actions/workflows/deploy-server.yml)

[![Healthcheck](https://github.com/bgord/showcase/actions/workflows/healthcheck.yml/badge.svg)](https://github.com/bgord/showcase/actions/workflows/healthcheck.yml)

[Check status](https://bgord.github.io/statuses/history/showcase)

## Configuration:

Clone the repository

```
git clone git@github.com:bgord/showcase.git --recurse-submodules
```

Install packages

```
bun i
```

Create env files

```
cp .env.example .env.local
cp .env.example .env.test
```

Start the app

```
./bgord-scripts/local-server-start.sh
```

Run the tests

```
./bgord-scripts/test-run.sh
```

Generate production master key

Master key fils hould include 64 hex characters

```
bun run bgord-scripts/secrets-encrypt.ts --master-key /run/master-key.txt --input /project/path/.env.production --output /project/path/infra/secrets.enc
```

## Domain:

```
modules/
├── auth
│   ├── events
│   │   ├── ACCOUNT_CREATED_EVENT.ts
│   │   ├── ACCOUNT_DELETED_EVENT.ts
│   ├── open-host-queries
│   │   ├── user-contact.ts
│   │   └── user-directory.ts
│   ├── services
│   │   ├── email-verification-notification-composer.ts
│   │   └── password-reset-notification-composer.ts
│   └── value-objects
│       ├── password.ts
│       └── user-id.ts
├── campaigns
│   ├── command-handlers
│   │   ├── handleCampaignRequestCommand.ts
│   ├── commands
│   │   ├── CAMPAIGN_REQUEST_COMMAND.ts
│   ├── events
│   │   ├── CAMPAIGN_REQUESTED_EVENT.ts
│   ├── invariants
│   │   ├── mailing-list-has-recipients.ts
│   │   └── no-campaign-requested-today.ts
│   ├── policies
│   │   ├── campaign-broadcaster.ts
│   │   └── resource-published-campaign-scheduler.ts
│   ├── ports
│   │   ├── campaign-content-resolver.ts
│   ├── queries
│   │   ├── campaign-list.ts
│   │   ├── campaign-requested-today-count.ts
│   ├── services
│   │   ├── campaign-content-resolver-resource-published.ts
│   │   ├── resource-published-audio-notification-composer.ts
│   │   ├── resource-published-notification-composer.ts
│   │   ├── resource-published-photo-notification-composer.ts
│   │   └── resource-published-video-notification-composer.ts
│   └── value-objects
│       ├── campaign-id.ts
│       ├── campaign-snapshot.ts
│       ├── campaign-trigger-name.ts
│       ├── campaign-trigger.ts
├── languages.ts
├── newsletter
│   ├── aggregates
│   │   └── newsletter-sign-up.ts
│   ├── command-handlers
│   │   ├── handleNewsletterSignUpConfirmationResendCommand.ts
│   │   ├── handleNewsletterSignUpConfirmCommand.ts
│   │   ├── handleNewsletterSignUpExpireCommand.ts
│   │   ├── handleNewsletterSignUpRequestCommand.ts
│   │   ├── handleNewsletterSignUpUnsubscribeCommand.ts
│   ├── commands
│   │   ├── NEWSLETTER_SIGN_UP_CONFIRM_COMMAND.ts
│   │   ├── NEWSLETTER_SIGN_UP_CONFIRMATION_RESEND_COMMAND.ts
│   │   ├── NEWSLETTER_SIGN_UP_EXPIRE_COMMAND.ts
│   │   ├── NEWSLETTER_SIGN_UP_REQUEST_COMMAND.ts
│   │   └── NEWSLETTER_SIGN_UP_UNSUBSCRIBE_COMMAND.ts
│   ├── events
│   │   ├── NEWSLETTER_SIGN_UP_CONFIRMATION_RESENT_EVENT.ts
│   │   ├── NEWSLETTER_SIGN_UP_CONFIRMED_EVENT.ts
│   │   ├── NEWSLETTER_SIGN_UP_EXPIRED_EVENT.ts
│   │   ├── NEWSLETTER_SIGN_UP_REQUESTED_EVENT.ts
│   │   └── NEWSLETTER_SIGN_UP_UNSUBSCRIBED_EVENT.ts
│   ├── invariants
│   │   ├── newsletter-email-is-unused.ts
│   │   ├── newsletter-sign-up-confirmation-resend-cap.ts
│   │   ├── newsletter-sign-up-is-active.ts
│   │   ├── newsletter-sign-up-is-unconfirmed.ts
│   │   ├── newsletter-sign-up-request-token-is-active.ts
│   │   ├── newsletter-sign-up-request-token-is-expired.ts
│   │   └── newsletter-sign-up-request-token-matches.ts
│   ├── open-host-queries
│   │   ├── mailing-list-recipients-count.ts
│   │   └── mailing-list.ts
│   ├── policies
│   │   ├── newsletter-sign-up-confirmation-notifier.ts
│   │   └── newsletter-sign-up-expirer.ts
│   ├── ports
│   │   └── newsletter-sign-up-repository.ts
│   ├── queries
│   │   ├── get-email-count.ts
│   │   ├── list-newsletter-sign-ups-expired.ts
│   │   └── list-newsletter-sign-ups.ts
│   ├── services
│   │   └── newsletter-sign-up-request-confirmation-notification-composer.ts
│   └── value-objects
│       ├── newsletter-sign-up-email.ts
│       ├── newsletter-sign-up-id.ts
│       ├── newsletter-sign-up-request-token.ts
│       ├── newsletter-sign-up-status-enum.ts
│       └── newsletter-sign-up.snapshot.ts
├── preferences
│   └── policies
│       └── set-default-user-language.ts
├── showcase
│   ├── aggregates
│   │   ├── audio.ts
│   │   ├── photo.ts
│   │   ├── resource.ts
│   │   └── video.ts
│   ├── command-handlers
│   │   ├── handleAudioDeleteCommand.ts
│   │   ├── handleAudioUploadCommand.ts
│   │   ├── handlePhotoDeleteCommand.ts
│   │   ├── handlePhotoUploadCommand.ts
│   │   ├── handleResourceDeleteCommand.ts
│   │   ├── handleResourcePublicationCancelCommand.ts
│   │   ├── handleResourcePublicationScheduleCommand.ts
│   │   ├── handleResourcePublishCommand.ts
│   │   ├── handleResourceUnpublishCommand.ts
│   │   ├── handleVideoDeleteCommand.ts
│   │   ├── handleVideoUploadCommand.ts
│   ├── commands
│   │   ├── AUDIO_DELETE_COMMAND.ts
│   │   ├── AUDIO_UPLOAD_COMMAND.ts
│   │   ├── PHOTO_DELETE_COMMAND.ts
│   │   ├── PHOTO_UPLOAD_COMMAND.ts
│   │   ├── RESOURCE_DELETE_COMMAND.ts
│   │   ├── RESOURCE_PUBLICATION_CANCEL_COMMAND.ts
│   │   ├── RESOURCE_PUBLICATION_SCHEDULE_COMMAND.ts
│   │   ├── RESOURCE_PUBLISH_COMMAND.ts
│   │   ├── RESOURCE_UNPUBLISH_COMMAND.ts
│   │   ├── VIDEO_DELETE_COMMAND.ts
│   │   └── VIDEO_UPLOAD_COMMAND.ts
│   ├── events
│   │   ├── AUDIO_DELETED_EVENT.ts
│   │   ├── AUDIO_UPLOADED_EVENT.ts
│   │   ├── PHOTO_DELETED_EVENT.ts
│   │   ├── PHOTO_UPLOADED_EVENT.ts
│   │   ├── RESOURCE_CREATED_EVENT.ts
│   │   ├── RESOURCE_DELETED_EVENT.ts
│   │   ├── RESOURCE_PUBLICATION_CANCELED_EVENT.ts
│   │   ├── RESOURCE_PUBLICATION_SCHEDULED_EVENT.ts
│   │   ├── RESOURCE_PUBLISHED_EVENT.ts
│   │   ├── RESOURCE_REPUBLISHED_EVENT.ts
│   │   ├── RESOURCE_UNPUBLISHED_EVENT.ts
│   │   ├── VIDEO_DELETED_EVENT.ts
│   │   └── VIDEO_UPLOADED_EVENT.ts
│   ├── invariants
│   │   ├── audio-is-created.ts
│   │   ├── photo-constraints.ts
│   │   ├── photo-is-created.ts
│   │   ├── resource-is-draft.ts
│   │   ├── resource-is-not-duplicated.ts
│   │   ├── resource-is-not-published.ts
│   │   ├── resource-is-published.ts
│   │   ├── resource-is-scheduled.ts
│   │   ├── resource-publication-in-the-future.ts
│   │   ├── resource-publication-time-arrived.ts
│   │   └── video-is-created.ts
│   ├── open-host-queries
│   │   ├── published-audio-get.ts
│   │   ├── published-photo-get.ts
│   │   ├── published-video-get.ts
│   │   └── resource-access-policy.ts
│   ├── policies
│   │   ├── content-deleter.ts
│   │   └── resource-scheduled-publisher.ts
│   ├── ports
│   │   ├── audio-repository.ts
│   │   ├── photo-repository.ts
│   │   ├── resource-repository.ts
│   │   └── video-repository.ts
│   ├── queries
│   │   ├── get-resource.ts
│   │   ├── list-audios.ts
│   │   ├── list-photos.ts
│   │   ├── list-resources-scheduled-for-publication.ts
│   │   ├── list-showcase.ts
│   │   ├── list-videos.ts
│   │   └── resource-exists.ts
│   ├── services
│   │   └── resource-manager.ts
│   └── value-objects
│       ├── audio-key.ts
│       ├── audio-max-size.ts
│       ├── audio-mime-registry.ts
│       ├── audio-snapshot.ts
│       ├── audio-status-enum.ts
│       ├── base-key.ts
│       ├── location.ts
│       ├── photo-key.ts
│       ├── photo-max-side.ts
│       ├── photo-max-size.ts
│       ├── photo-mime-registry.ts
│       ├── photo-side.ts
│       ├── photo-snapshot.ts
│       ├── photo-status-enum.ts
│       ├── photo-thumbnail-key.ts
│       ├── photo-thumbnail-side.ts
│       ├── resource-id.ts
│       ├── resource-kind-enum.ts
│       ├── resource-snapshot.ts
│       ├── resource-status-enum.ts
│       ├── title.ts
│       ├── video-key.ts
│       ├── video-max-size.ts
│       ├── video-mime-registry.ts
│       ├── video-snapshot.ts
│       └── video-status-enum.ts
└── supported-languages.ts
```

## App:

```
app/
├── http
│   ├── campaigns
│   │   ├── campaign-list.ts
│   ├── error-handler.ts
│   ├── history
│   │   ├── history-list.ts
│   ├── newsletter
│   │   ├── newsletter-sign-up-confirm.ts
│   │   ├── newsletter-sign-up-confirmation-resend.ts
│   │   ├── newsletter-sign-up-list.ts
│   │   ├── newsletter-sign-up-request.ts
│   │   ├── newsletter-sign-up-unsubscribe-get.ts
│   │   └── newsletter-sign-up-unsubscribe-post.ts
│   ├── preferences
│   │   └── update-user-language.ts
│   ├── publishing
│   └── showcase
│       ├── audio-upload.ts
│       ├── list-audios.ts
│       ├── list-photos.ts
│       ├── list-videos.ts
│       ├── photo-upload.ts
│       ├── publications.ts
│       ├── resource-delete.ts
│       ├── resource-get.ts
│       ├── resource-publication-cancel.ts
│       ├── resource-publication-schedule.ts
│       ├── resource-publish.ts
│       ├── resource-unpublish.ts
│       └── video-upload.ts
├── routes
└── services
    ├── audio-upload-form.ts
    ├── newsletter-signup-form.ts
    ├── photo-upload-form.ts
    ├── resource-schedule-form.ts
    └── video-upload-form.ts
```

## Infra:

```
infra/
├── adapters
│   ├── auth
│   │   ├── user-contact.adapter.ts
│   │   └── user-directory.adapter.ts
│   ├── campaigns
│   │   ├── campaign-list.adapter.ts
│   │   ├── campaign-requested-today-count.adapter.ts
│   ├── history
│   │   ├── history-projection.adapter.ts
│   │   ├── history-reader.adapter.ts
│   │   ├── history-writer.adapter.ts
│   ├── newsletter
│   │   ├── get-email-count.adapter.ts
│   │   ├── list-newsletter-sign-ups-expired.adapter.ts
│   │   ├── list-newsletter-sign-ups.adapter.ts
│   │   ├── mailing-list-recipients-count.adapter.ts
│   │   ├── mailing-list.adapter.ts
│   │   └── newsletter-sign-up-repository.adapter.ts
│   ├── preferences
│   │   ├── user-language-ohq.adapter.ts
│   │   └── user-language-query.adapter.ts
│   ├── showcase
│   │   ├── audio-repository.adapter.ts
│   │   ├── get-resource.adapter.ts
│   │   ├── list-audios.adapter.ts
│   │   ├── list-photos.adapter.ts
│   │   ├── list-resources-scheduled-for-publication.adapter.ts
│   │   ├── list-showcase.adapter.ts
│   │   ├── list-videos.adapter.ts
│   │   ├── photo-repository.adapter.ts
│   │   ├── published-audio-get.adapter.ts
│   │   ├── published-photo-get.adapter.ts
│   │   ├── published-video-get.adapter.ts
│   │   ├── resource-exists.adapter.ts
│   │   ├── resource-repository.adapter.ts
│   │   └── video-repository.adapter.ts
│   └── system
│       ├── certificate-inspector.adapter.ts
│       ├── clock.adapter.ts
│       ├── disk-space-checker.adapter.ts
│       ├── file-cleaner.adapter.ts
│       ├── file-inspection.adapter.ts
│       ├── file-reader-json.adapter.ts
│       ├── file-renamer.adapter.ts
│       ├── file-writer.adapter.ts
│       ├── hash-file.adapter.ts
│       ├── id-provider.adapter.ts
│       ├── image-info.adapter.ts
│       ├── image-processor.adapter.ts
│       ├── logger.adapter.ts
│       ├── mailer.adapter.ts
│       ├── nonce-provider.adapter.ts
│       ├── remote-file-storage.adapter.ts
│       ├── secure-key-generator.ts
│       ├── sleeper.adapter.ts
│       ├── temporary-file.adapter.ts
│       ├── timekeeper.adapter.ts
│       ├── timeout-runner.adapter.ts
│       └── tmp
│           ├── 09e031d4-0b0d-4c49-9967-e9c690ec0fec.webp
│           ├── 1777589522524.html
│           ├── 20a4312e-3f48-4d6d-a6e2-2c7ad4f80604.webp
│           ├── 27d67abd-cb04-4b51-aa7f-c43a6153965f.webp
│           ├── 51ef67e8-5678-4cac-a4b2-d1b7844a438c.webp
│           ├── 5545a1fe-9a8d-4d29-9265-0f13390f1f19.wav
│           ├── 5c4796b5-4c5b-484a-9d71-831c0e879eff.webp
│           ├── 7ee59af2-8c80-474d-b548-915418693972.webp
│           ├── 8fac8ddb-c5cf-4dc9-a1fe-188a8cd0bfb0.webp
│           ├── 9725db34-dde5-4562-92fb-889d14ecd071.webp
│           ├── c201fab9-3c7d-4ec6-8419-a6c43d514eb3.webp
│           ├── f868e424-c0bf-4003-934e-abc79545202c.webp
│           ├── thumbnail-09e031d4-0b0d-4c49-9967-e9c690ec0fec.webp
│           ├── thumbnail-20a4312e-3f48-4d6d-a6e2-2c7ad4f80604.webp
│           ├── thumbnail-27d67abd-cb04-4b51-aa7f-c43a6153965f.webp
│           ├── thumbnail-51ef67e8-5678-4cac-a4b2-d1b7844a438c.webp
│           ├── thumbnail-5c4796b5-4c5b-484a-9d71-831c0e879eff.webp
│           ├── thumbnail-7ee59af2-8c80-474d-b548-915418693972.webp
│           ├── thumbnail-8fac8ddb-c5cf-4dc9-a1fe-188a8cd0bfb0.webp
│           ├── thumbnail-9725db34-dde5-4562-92fb-889d14ecd071.webp
│           ├── thumbnail-c201fab9-3c7d-4ec6-8419-a6c43d514eb3.webp
│           └── thumbnail-f868e424-c0bf-4003-934e-abc79545202c.webp
├── bootstrap.ts
├── db.ts
├── e2e
│   └── home.spec.ts
├── env.ts
├── projections
│   ├── audio.projector.ts
│   ├── campaigns.projector.ts
│   ├── history.projector.ts
│   ├── newsletter-sign-up.projector.ts
│   ├── photo.projector.ts
│   ├── preferences.projector.ts
│   ├── resource.projector.ts
│   └── video.projector.ts
├── register-command-handlers.ts
├── register-cron-tasks.ts
├── register-event-handlers.ts
├── register-sse-handlers.ts
├── schema.ts
├── tools
│   ├── build-info-config.adapter.ts
│   ├── cache-response.ts
│   ├── command-bus.ts
│   ├── cron-scheduler.adapter.ts
│   ├── event-bus.ts
│   ├── event-handler.ts
│   ├── event-store.ts
│   ├── hash-content.strategy.ts
│   ├── job-queue.adapter.ts
│   ├── prerequisites.ts
│   ├── shield-auth.strategy.ts
│   ├── shield-basic-auth.strategy.ts
│   ├── shield-captcha.strategy.ts
│   ├── shield-rate-limit.strategy.ts
│   ├── shield-security.strategy.ts
│   ├── shield-timeout.strategy.ts
│   ├── sitemap.ts
│   └── sse-registry.adapter.ts
└── translations
    ├── en.json
    └── pl.json
```
