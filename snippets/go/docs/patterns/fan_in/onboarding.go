package fan_in

// !snippet:start

import (
	"context"

	"github.com/inngest/inngestgo"
	"github.com/inngest/inngestgo/group"
	"github.com/inngest/inngestgo/step"
)

type UserSignedUpData struct {
	UserID string `json:"userId"`
	Email  string `json:"email"`
}

func Onboarding(client inngestgo.Client) (inngestgo.ServableFunction, error) {
	return inngestgo.CreateFunction(
		client,
		inngestgo.FunctionOpts{ID: "personalize-onboarding"},
		inngestgo.EventTrigger("app/user.signed_up", nil),
		func(ctx context.Context, input inngestgo.Input[UserSignedUpData]) (any, error) {
			results := group.Parallel(
				ctx,
				func(ctx context.Context) (any, error) {
					return step.Run(ctx, "create-workspace", func(ctx context.Context) (any, error) {
						return createWorkspace(ctx, input.Event.Data.UserID)
					})
				},
				func(ctx context.Context) (any, error) {
					return step.Run(ctx, "lookup-company", func(ctx context.Context) (any, error) {
						return lookupCompany(ctx, input.Event.Data.Email)
					})
				},
			)
			if err := results.AnyError(); err != nil {
				return nil, err
			}

			_, err := step.Run(ctx, "send-onboarding-email", func(ctx context.Context) (any, error) {
				return nil, sendOnboardingEmail(ctx, input.Event.Data.Email, results[0].Value, results[1].Value)
			})
			return nil, err
		},
	)
}

// !snippet:end
